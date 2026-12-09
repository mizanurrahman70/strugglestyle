// A snapshot stored on every publish so an earlier version can be restored (design D2, D10).
// The publish service keeps the newest 20 per document.
import mongoose from 'mongoose';

const { Schema } = mongoose;

const versionSchema = new Schema(
  {
    docType: { type: String, required: true, enum: ['page', 'entry'] },
    docId: { type: Schema.Types.ObjectId, required: true },
    // For a page: { sections }. For an entry: { data }.
    snapshot: { type: Schema.Types.Mixed, required: true },
    mediaRefs: { type: [String], default: [] },
    publishedAt: { type: Date, required: true, default: () => new Date() },
    publishedBy: { type: Schema.Types.ObjectId, default: null },
  },
  { minimize: false },
);

versionSchema.index({ docType: 1, docId: 1, publishedAt: -1 });
versionSchema.index({ mediaRefs: 1 });

export const Version = mongoose.models.Version ?? mongoose.model('Version', versionSchema);
