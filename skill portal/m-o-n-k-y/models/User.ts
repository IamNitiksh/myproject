import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  role?: 'student' | 'company' | 'admin';
  skills?: string[];
  profile?: {
    bio?: string;
    education?: string;
    resumeUrl?: string;
  };
  refreshTokens?: string[];
  createdAt?: Date;
}

const UserSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, index: true },
  password: { type: String },
  role: { type: String, enum: ['student', 'company', 'admin'], default: 'student' },
  skills: { type: [String], default: [] },
  // profile subdocument for richer user information
  profile: {
    bio: { type: String, default: '' },
    education: { type: String, default: '' },
    resumeUrl: { type: String, default: '' }
  },
  // refresh tokens stored for session persistence (simple approach)
  refreshTokens: { type: [String], default: [] },
  createdAt: { type: Date, default: Date.now }
});

export default (mongoose.models.User as mongoose.Model<IUser>) || mongoose.model<IUser>('User', UserSchema);
