import { ILink } from '@/definition/interface';
import mongoose, { Document, Schema, Model } from 'mongoose';

interface LinkDocument extends Omit<ILink, '_id'>, Document {}

const linkSchema = new Schema<LinkDocument>(
  {
    title: {
      type: String,
      required: true
    },
    destinationURL: {
      type: String,
      required: true
    },
    code: {
      type: String,
      required: true,
      unique: true,
      index: true
    }
  },
  { timestamps: true, versionKey: false }
);

const LinkModel: Model<LinkDocument> =
  mongoose.models.Link || mongoose.model('Link', linkSchema);

export default LinkModel;
