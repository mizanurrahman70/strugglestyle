// Draft, publish, discard, version history and restore, shared by pages and collection entries (design D2, D10).
// An "adapter" says how one kind of document differs (which model, where its payload lives, how it is validated).
//
//   adapter = { docType, Model, label, payloadKey, filter(ref), validate(payload, ref), read(payload), tags(ref),
//               ensure?(ref) }
//
// User content only ever enters an aggregation pipeline through `$literal`, so text such as "$100" is stored as text.
import { isDeepStrictEqual } from 'node:util';
import mongoose from 'mongoose';
import { HttpError } from '#common/errors/http-error.js';
import { Version } from '../../models/version.js';
import { collectMediaRefs } from './media-refs.js';

export const MAX_VERSIONS = 20;

const notFound = (adapter) => new HttpError(404, 'not_found', `${adapter.label} not found`);

export const validationFailed = (errors) => new HttpError(422, 'validation_failed', 'The content has invalid fields', { errors });

/** A user id from a session, as an ObjectId, or null when there is none. */
const toObjectId = (value) => (value && mongoose.isValidObjectId(value) ? new mongoose.Types.ObjectId(String(value)) : null);

/** The pipeline stage that keeps `mediaRefs` equal to the union of the draft's and the published copy's images. */
const UNION_REFS = { $set: { mediaRefs: { $setUnion: [{ $ifNull: ['$draftRefs', []] }, { $ifNull: ['$publishedRefs', []] }] } } };

export function createCore({ revalidate = async () => true, now = () => new Date(), maxVersions = MAX_VERSIONS } = {}) {
  async function findDoc(adapter, ref, { session } = {}) {
    await adapter.ensure?.(ref);
    const doc = await adapter.Model.findOne(adapter.filter(ref))
      .session(session ?? null)
      .lean();
    if (!doc) throw notFound(adapter);
    return doc;
  }

  /** Overwrites the draft payload and bumps its rev. `extra` adds fields to set (for example a new slug). */
  async function writeDraft(adapter, filter, payload, userId, extra = {}) {
    const key = `draft.${adapter.payloadKey}`;
    return adapter.Model.collection.findOneAndUpdate(
      filter,
      [
        {
          $set: {
            ...extra,
            [key]: { $literal: payload },
            'draft.rev': { $add: ['$draft.rev', 1] },
            'draft.updatedAt': now(),
            'draft.updatedBy': toObjectId(userId),
            draftRefs: { $literal: collectMediaRefs(payload) },
          },
        },
        UNION_REFS,
      ],
      { returnDocument: 'after' },
    );
  }

  const summary = (adapter, doc) => ({
    rev: doc.draft.rev,
    updatedAt: doc.draft.updatedAt,
    updatedBy: doc.draft.updatedBy ? String(doc.draft.updatedBy) : null,
    published: doc.published
      ? { publishedAt: doc.published.publishedAt, publishedBy: doc.published.publishedBy ? String(doc.published.publishedBy) : null }
      : null,
    hasUnpublishedChanges: !doc.published || !isDeepStrictEqual(doc.draft[adapter.payloadKey], doc.published[adapter.payloadKey]),
  });

  return {
    summary,
    findDoc,

    /** The admin's view of a document: its draft and whether it differs from what is live. */
    async getDraft(adapter, ref) {
      const doc = await findDoc(adapter, ref);
      const payload = adapter.read(doc.draft[adapter.payloadKey]);
      return { ...adapter.shape(doc), [adapter.payloadKey]: payload, ...(await adapter.draftView?.(payload)), ...summary(adapter, doc) };
    },

    /** Saves the draft if `baseRev` is still the current rev; otherwise 409 and nothing changes. */
    async saveDraft(adapter, ref, payload, { baseRev, userId, extra } = {}) {
      if (!Number.isInteger(baseRev) || baseRev < 1)
        throw new HttpError(400, 'invalid_request', 'baseRev must be the revision this edit is based on');
      const current = await findDoc(adapter, ref);
      // An editor tab opened before a section type was upgraded still sends the old version: bring it up to date
      // (as reads do) instead of refusing the save.
      payload = adapter.upgrade ? adapter.upgrade(payload) : payload;
      const errors = await adapter.validate(payload, ref);
      if (errors.length) throw validationFailed(errors);
      await adapter.beforeWrite?.(payload, ref);
      const filter = { _id: current._id, 'draft.rev': baseRev };
      const updated = await writeDraft(adapter, filter, payload, userId, extra);
      if (!updated) {
        const latest = await adapter.Model.findOne({ _id: current._id }, { 'draft.rev': 1 }).lean();
        throw new HttpError(409, 'conflict', 'This was changed since you opened it. Reload to see the latest.', {
          currentRev: latest?.draft.rev ?? null,
          baseRev,
        });
      }
      return { ...adapter.shape(updated), ...summary(adapter, updated) };
    },

    /**
     * Validates the draft and makes it the published copy, in one transaction with its version record.
     * An invalid draft is refused and nothing changes. The website is told afterwards; that cannot undo the publish.
     */
    async publish(adapter, ref, { userId } = {}) {
      const session = await mongoose.startSession();
      let outcome;
      try {
        await session.withTransaction(async () => {
          const doc = await findDoc(adapter, ref, { session });
          // The stored draft may predate a section type's current version; it is published upgraded, as it is read.
          const payload = adapter.read(doc.draft[adapter.payloadKey]);
          const errors = await adapter.validate(payload, ref, { session, forPublish: true });
          if (errors.length) throw validationFailed(errors);

          const publishedAt = now();
          const publishedBy = toObjectId(userId);
          const refs = collectMediaRefs(payload);
          await adapter.Model.collection.updateOne(
            { _id: doc._id },
            [
              {
                $set: {
                  published: { $literal: { [adapter.payloadKey]: payload, publishedAt, publishedBy } },
                  publishedRefs: { $literal: refs },
                },
              },
              UNION_REFS,
            ],
            { session },
          );
          await Version.create(
            [
              {
                docType: adapter.docType,
                docId: doc._id,
                snapshot: { [adapter.payloadKey]: payload },
                mediaRefs: refs,
                publishedAt,
                publishedBy,
              },
            ],
            { session },
          );
          // Keep only the newest `maxVersions` for this document.
          const stale = await Version.find({ docType: adapter.docType, docId: doc._id }, { _id: 1 })
            .sort({ publishedAt: -1, _id: -1 })
            .skip(maxVersions)
            .session(session)
            .lean();
          if (stale.length) await Version.deleteMany({ _id: { $in: stale.map((v) => v._id) } }, { session });
          outcome = { publishedAt, publishedBy: publishedBy ? String(publishedBy) : null, rev: doc.draft.rev };
        });
      } finally {
        await session.endSession();
      }
      const revalidated = await revalidate(await adapter.tags(ref));
      return { ...outcome, revalidated };
    },

    /** Resets the draft to the published copy. */
    async discard(adapter, ref, { userId } = {}) {
      const doc = await findDoc(adapter, ref);
      if (!doc.published) throw new HttpError(409, 'no_published_copy', 'There is no published copy to go back to');
      await adapter.beforeWrite?.(doc.published[adapter.payloadKey], ref);
      const updated = await writeDraft(adapter, { _id: doc._id }, doc.published[adapter.payloadKey], userId);
      return { ...adapter.shape(updated), ...summary(adapter, updated) };
    },

    /** The stored versions, newest first, without their content. */
    async versions(adapter, ref) {
      const doc = await findDoc(adapter, ref);
      const versions = await Version.find({ docType: adapter.docType, docId: doc._id }, { snapshot: 0 })
        .sort({ publishedAt: -1, _id: -1 })
        .limit(maxVersions)
        .lean();
      return versions.map((v) => ({
        id: String(v._id),
        publishedAt: v.publishedAt,
        publishedBy: v.publishedBy ? String(v.publishedBy) : null,
      }));
    },

    /** Copies a stored version into the draft. The site changes only when the draft is published. */
    async restore(adapter, ref, versionId, { userId } = {}) {
      const doc = await findDoc(adapter, ref);
      const version = mongoose.isValidObjectId(versionId)
        ? await Version.findOne({ _id: versionId, docType: adapter.docType, docId: doc._id }).lean()
        : null;
      if (!version) throw new HttpError(404, 'not_found', 'Version not found');
      const payload = adapter.read(version.snapshot[adapter.payloadKey]);
      await adapter.beforeWrite?.(payload, ref);
      const updated = await writeDraft(adapter, { _id: doc._id }, payload, userId);
      return { ...adapter.shape(updated), ...summary(adapter, updated) };
    },
  };
}
