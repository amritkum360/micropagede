const mongoose = require('mongoose');

const domainSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    websiteId: { type: mongoose.Schema.Types.ObjectId, ref: 'Website', required: true, index: true },
    subdomain: { type: String, lowercase: true, trim: true },
    customDomain: { type: String, lowercase: true, trim: true },
    isPublished: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Domain', domainSchema);
