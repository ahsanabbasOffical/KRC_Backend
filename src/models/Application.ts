import { Schema, model } from 'mongoose';

const ApplicationSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  department: { type: String, required: true },
  experienceYears: { type: Number, required: true },
  linkedinProfile: { type: String, default: '' },
  coverLetter: { type: String, required: true },
  resumeUrl: { type: String, required: true }, 
  createdAt: { type: Date, default: Date.now }
});

export const Application = model('Application', ApplicationSchema);