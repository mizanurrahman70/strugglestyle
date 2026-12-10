// An administrator who can sign in and edit the website (spec admin-auth, design D2).
import mongoose from 'mongoose';

const { Schema } = mongoose;

const adminSchema = new Schema(
  {
    username: { type: String, required: true, lowercase: true, trim: true },
    name: { type: String, default: '', trim: true, maxlength: 100 },
    // bcrypt hash only; the password itself is never stored.
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['admin'], default: 'admin' },
    // Bumped when a refresh token is reused, so every access token issued before stops working.
    tokenVersion: { type: Number, default: 0, min: 0 },
    lastLoginAt: { type: Date, default: null },
  },
  { timestamps: true },
);

adminSchema.index({ username: 1 }, { unique: true });

export const Admin = mongoose.models.Admin ?? mongoose.model('Admin', adminSchema);
