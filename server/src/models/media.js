// Metadata of an uploaded file. The file itself lives in the storage driver (design D11).
import mongoose from 'mongoose';

const { Schema } = mongoose;

const mediaSchema = new Schema(
  {
    // Where the storage driver keeps the file, for example `2026/12/<hash>.webp`.
    key: { type: String, required: true },
    // Root-relative URL that content stores, for example `/cms/uploads/2026/12/<hash>.webp`.
    url: { type: String, required: true },
    mime: { type: String, required: true },
    size: { type: Number, required: true, min: 0 },
    width: { type: Number, default: null, min: 1 },
    height: { type: Number, default: null, min: 1 },
    alt: { type: String, default: '', maxlength: 300 },
    // SHA-256 of the file content, so the seed and uploads can reuse an identical file.
    hash: { type: String, default: null },
    uploadedBy: { type: Schema.Types.ObjectId, default: null },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

mediaSchema.index({ key: 1 }, { unique: true });
// Unique only when a hash exists, so media without one never collide.
mediaSchema.index({ hash: 1 }, { unique: true, partialFilterExpression: { hash: { $type: 'string' } } });
mediaSchema.index({ createdAt: -1 });

export const Media = mongoose.models.Media ?? mongoose.model('Media', mediaSchema);
