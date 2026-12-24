const mongoose = require('mongoose');

const websiteSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    name: { type: String, required: true, trim: true },
    data: { type: mongoose.Schema.Types.Mixed, default: {} },
    isPublished: { type: Boolean, default: false },
    publishedUrl: { type: String, default: null },
  },
  { timestamps: true }
);

websiteSchema.index({ 'data.subdomain': 1 });
websiteSchema.index({ 'data.customDomain': 1 });

module.exports = mongoose.model('Website', websiteSchema);
