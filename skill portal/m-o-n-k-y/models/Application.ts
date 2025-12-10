import mongoose, { Schema, Document } from 'mongoose';

export interface IApplication extends Document {
  applicant: mongoose.Types.ObjectId;
  job: mongoose.Types.ObjectId;
  status?: 'applied' | 'reviewing' | 'accepted' | 'rejected';
  resume?: string;
  createdAt?: Date;
}

const ApplicationSchema = new Schema<IApplication>({
  applicant: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  job: { type: Schema.Types.ObjectId, ref: 'Job', required: true },
  status: { type: String, enum: ['applied', 'reviewing', 'accepted', 'rejected'], default: 'applied' },
  resume: { type: String },
  createdAt: { type: Date, default: Date.now }
});

export default (mongoose.models.Application as mongoose.Model<IApplication>) || mongoose.model<IApplication>('Application', ApplicationSchema);
