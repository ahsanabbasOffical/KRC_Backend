import { Schema, model } from 'mongoose';

const BlogSchema = new Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  content: { type: String, required: true },
  author: { type: String, default: 'KRC Engineering Desk' },
  createdAt: { type: Date, default: Date.now }
});

export const Blog = model('Blog', BlogSchema);