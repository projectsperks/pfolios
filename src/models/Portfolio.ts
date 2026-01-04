import mongoose, { Schema, model, models, CallbackWithoutResultAndOptionalError } from 'mongoose';

const PortfolioSchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  fullName: { type: String, required: true, trim: true },
  profession: { type: String, required: true, trim: true },
  category: {
    type: String,
    required: true,
    enum: ['actor', 'musician', 'influencer', 'athlete', 'model', 'public-speaker', 'other'],
    default: 'actor'
  },
  tagline: { type: String, trim: true },
  bio: { type: String, trim: true },
  location: { type: String, trim: true },
  email: { type: String, required: true, lowercase: true, trim: true },
  phone: { type: String, trim: true },
  avatarUrl: { type: String, default: null },
  coverImageUrl: { type: String, default: null },
  templateId: { type: String, required: true, default: 'celebrity' },
  theme: {
    primaryColor: { type: String, default: '#7c3aed' },
    secondaryColor: { type: String, default: '#1e1b4b' },
    backgroundColor: { type: String, default: '#0f0f0f' },
    accentColor: { type: String, default: '#f59e0b' }
  },
  projects: [{
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    imageUrl: { type: String, default: null },
    projectUrl: { type: String, default: null },
    technologies: [{ type: String, trim: true }],
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 }
  }],
  achievements: [{
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    date: { type: Date, default: null },
    category: { type: String, enum: ['award', 'achievement', 'nomination', 'recognition'], default: 'achievement' },
    organization: { type: String, trim: true },
    imageUrl: { type: String, default: null },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 }
  }],
  gallery: [{
    title: { type: String, trim: true },
    imageUrl: { type: String, required: true },
    description: { type: String, trim: true },
    category: { type: String, enum: ['headshot', 'behind-scenes', 'event', 'personal', 'professional'], default: 'professional' },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 }
  }],
  pressMentions: [{
    title: { type: String, required: true, trim: true },
    publication: { type: String, required: true, trim: true },
    url: { type: String, default: null },
    date: { type: Date, default: null },
    excerpt: { type: String, trim: true },
    featured: { type: Boolean, default: false }
  }],
  experience: [{
    company: { type: String, required: true, trim: true },
    position: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, default: null },
    isCurrent: { type: Boolean, default: false },
    location: { type: String, trim: true }
  }],
  education: [{
    institution: { type: String, required: true, trim: true },
    degree: { type: String, required: true, trim: true },
    field: { type: String, trim: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    description: { type: String, trim: true }
  }],
  skills: [{
    name: { type: String, required: true, trim: true },
    category: { type: String, enum: ['technical', 'soft', 'language', 'tool'], default: 'technical' },
    level: { type: Number, min: 1, max: 5, default: 3 }
  }],
  socialLinks: [{
    platform: { type: String, required: true, enum: ['linkedin', 'github', 'twitter', 'instagram', 'facebook', 'youtube', 'tiktok', 'website', 'imdb', 'spotify', 'soundcloud'] },
    url: { type: String, required: true, trim: true },
    username: { type: String, trim: true }
  }],
  seoTitle: { type: String, trim: true },
  seoDescription: { type: String, trim: true },
  isPublic: { type: Boolean, default: false },
  isFeatured: { type: Boolean, default: false },
  isTrending: { type: Boolean, default: false },
  customDomain: { type: String, trim: true, unique: true, sparse: true },
  viewCount: { type: Number, default: 0 },
  lastViewedAt: { type: Date, default: null },
  language: { type: String, default: 'en' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});



PortfolioSchema.index({ userId: 1 });
PortfolioSchema.index({ isPublic: 1 });
PortfolioSchema.index({ customDomain: 1 });
PortfolioSchema.index({ category: 1 });
PortfolioSchema.index({ isFeatured: 1 });
PortfolioSchema.index({ isTrending: 1 });
PortfolioSchema.index({ createdAt: -1 });
PortfolioSchema.index({ viewCount: -1 });

export default models.Portfolio || model('Portfolio', PortfolioSchema);
