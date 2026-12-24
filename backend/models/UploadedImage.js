const mongoose = require('mongoose');

const uploadedImageSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    filename: { type: String, required: true },
    originalName: { type: String, required: true },
    url: { type: String, required: true },
    fileSize: { type: Number, required: true },
    fileType: { type: String, required: true },
    isServerImage: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('UploadedImage', uploadedImageSchema);
