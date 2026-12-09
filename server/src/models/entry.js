// One item of a named collection (news article, certification, category, ...) with its own draft and
// published copy and an explicit order (design D2). Its `data` is validated by the collection schema.
import mongoose from 'mongoose';
import { SLUG_MAX, SLUG_PATTERN } from '@strugglestyle/sections';

const { Schema } = mongoose;

const draft = new Schema(
  {
    data: { type: Schema.Types.Mixed, default: {} },
    rev: { type: Number, default: 1, min: 1 },
    updatedAt: { type: Date, default: () => new Date() },
    updatedBy: { type: Schema.Types.ObjectId, default: null },
  },
  { _id: false, minimize: false },
);

const published = new Schema(
  {
    data: { type: Schema.Types.Mixed, default: {} },
    publishedAt: { type: Date, required: true },
    publishedBy: { type: Schema.Types.ObjectId, default: null },
  },
  { _id: false, minimize: false },
);

const entrySchema = new Schema(
  {
    collection: { type: String, required: true, match: /^[a-z][A-Za-z0-9]*$/ },
    slug: { type: String, required: true, match: SLUG_PATTERN, maxlength: SLUG_MAX },
    order: { type: Number, default: 0 },
    draft: { type: draft, required: true },
    published: { type: published, default: null },
    // Image ids used by the draft and by the published copy. `mediaRefs` is their union, kept by the content
    // services in one update so an image in use by either copy is always found (media can't be deleted then).
    draftRefs: { type: [String], default: [] },
    publishedRefs: { type: [String], default: [] },
    mediaRefs: { type: [String], default: [] },
  },
  { minimize: false, suppressReservedKeysWarning: true },
);

entrySchema.index({ collection: 1, slug: 1 }, { unique: true });
entrySchema.index({ collection: 1, order: 1 });
entrySchema.index({ mediaRefs: 1 });

export const Entry = mongoose.models.Entry ?? mongoose.model('Entry', entrySchema);
