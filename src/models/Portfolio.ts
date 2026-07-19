import { Schema, model } from 'mongoose';

// Define the schema for your engineering projects showcase
const PortfolioSchema = new Schema({
  title: { 
    type: String, 
    required: true 
  },
  description: { 
    type: String, 
    required: true 
  },
  category: { 
    type: String, 
    required: true 
  }, 
  tags: [{ 
    type: String 
  }],
  imageUrl: { 
    type: String, 
    required: true 
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

// Named export matching your server.ts configuration
export const Portfolio = model('Portfolio', PortfolioSchema);