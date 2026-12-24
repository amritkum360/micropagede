const mongoose = require('mongoose');

const sslRequestSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    websiteId: { type: mongoose.Schema.Types.ObjectId, ref: 'Website', required: true },
    domain: { type: String, required: true, unique: true, lowercase: true, trim: true },
    status: { type: String, enum: ['pending', 'applied', 'failed'], default: 'pending' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('SslRequest', sslRequestSchema);
