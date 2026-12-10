// A page is one document holding an ordered list of sections, as a draft and a published copy (design D2).
// Section contents are validated against the section registry by the content services, not by Mongoose,
// so `sections` is stored as-is (Mixed).
import mongoose from 'mongoose';
import { isPageKey } from '@strugglestyle/sections';

const { Schema } = mongoose;

const draft = new Schema(
  {
    sections: { type: [Schema.Types.Mixed], default: [] },
    // Counter for optimistic concurrency: a save names the rev it was based on (design D2).
    rev: { type: Number, default: 1, min: 1 },
    updatedAt: { type: Date, default: () => new Date() },
    updatedBy: { type: Schema.Types.ObjectId, default: null },
  },
  { _id: false, minimize: false },
);

const published = new Schema(
  {
    sections: { type: [Schema.Types.Mixed], default: [] },
    publishedAt: { type: Date, required: true },
    publishedBy: { type: Schema.Types.ObjectId, default: null },
  },
  { _id: false, minimize: false },
);

const pageSchema = new Schema(
  {
    // A fixed page key, or a product page's (`product-<slug>`), which exists for every product category.
    key: { type: String, required: true, validate: { validator: isPageKey, message: 'Unknown page key' } },
    draft: { type: draft, required: true },
    // null until the page is first published; public reads answer 404 until then.
    published: { type: published, default: null },
    // Image ids used by the draft and by the published copy. `mediaRefs` is their union, kept by the content
    // services in one update so an image in use by either copy is always found (media can't be deleted then).
    draftRefs: { type: [String], default: [] },
    publishedRefs: { type: [String], default: [] },
    mediaRefs: { type: [String], default: [] },
  },
  { minimize: false },
);

pageSchema.index({ key: 1 }, { unique: true });
pageSchema.index({ mediaRefs: 1 });
// "Which pages link to this page?" is an indexed lookup over the sections themselves (design D13), so there is
// no stored copy of the answer to drift out of date.
pageSchema.index({ 'draft.sections.link.page': 1 });
pageSchema.index({ 'published.sections.link.page': 1 });

export const Page = mongoose.models.Page ?? mongoose.model('Page', pageSchema);
