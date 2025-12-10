import mongoose, { Schema, Document } from 'mongoose';

export interface IJob extends Document {
  title: string;
  description?: string;
  company: mongoose.Types.ObjectId;
  location?: string;
  salary?: string;
  createdAt?: Date;
}

const JobSchema = new Schema<IJob>({
  title: { type: String, required: true },
  description: { type: String },
  company: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  location: { type: String },
  salary: { type: String },
  createdAt: { type: Date, default: Date.now }
});

export default (mongoose.models.Job as mongoose.Model<IJob>) || mongoose.model<IJob>('Job', JobSchema);
