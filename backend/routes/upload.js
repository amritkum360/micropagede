const express = require('express');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const multer = require('multer');
const UploadedImage = require('../models/UploadedImage');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();
const IMAGE_LIMIT = 30;
const isVercel = Boolean(process.env.VERCEL);
const UPLOAD_DIR = isVercel ? '/tmp/uploads' : path.join(__dirname, '..', 'uploads');

try {
  if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  }
} catch (err) {
  console.warn('Could not create upload directory:', err.message);
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase() || '.png';
    cb(null, `${Date.now()}-${crypto.randomBytes(6).toString('hex')}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (!file.mimetype.startsWith('image/')) {
      return cb(new Error('Only image files are allowed'));
    }
    cb(null, true);
  },
});

// POST /api/upload
router.post('/upload', authMiddleware, async (req, res) => {
  try {
    const currentCount = await UploadedImage.countDocuments({ userId: req.userId });
    if (currentCount >= IMAGE_LIMIT) {
      return res.status(400).json({
        message: 'Image limit reached',
        limit: IMAGE_LIMIT,
        current: currentCount,
      });
    }

    upload.single('image')(req, res, async (err) => {
      if (err) {
        return res.status(400).json({ message: err.message || 'Upload failed' });
      }
      if (!req.file) {
        return res.status(400).json({ message: 'No image file provided' });
      }

      const backendUrl = process.env.BACKEND_URL || `http://localhost:${process.env.PORT || 5000}`;
      const fileUrl = `${backendUrl}/uploads/${req.file.filename}`;

      const record = await UploadedImage.create({
        userId: req.userId,
        filename: req.file.filename,
        originalName: req.file.originalname,
        url: fileUrl,
        fileSize: req.file.size,
        fileType: req.file.mimetype,
        isServerImage: true,
      });

      return res.status(201).json({
        message: 'Image uploaded successfully',
        file: {
          url: record.url,
          filename: record.filename,
          originalName: record.originalName,
          size: record.fileSize,
          mimetype: record.fileType,
        },
      });
    });
  } catch (err) {
    console.error('Upload error:', err);
    return res.status(500).json({ message: 'Upload failed' });
  }
});

// GET /api/user-images
router.get('/user-images', authMiddleware, async (req, res) => {
  try {
    const images = await UploadedImage.find({ userId: req.userId }).sort({ createdAt: -1 });
    return res.json({
      limit: IMAGE_LIMIT,
      images: images.map((img) => ({
        url: img.url,
        filename: img.filename,
        originalName: img.originalName,
        fileSize: img.fileSize,
        fileType: img.fileType,
        uploadedAt: img.createdAt,
        isServerImage: true,
      })),
    });
  } catch (err) {
    console.error('Get user images error:', err);
    return res.status(500).json({ message: 'Failed to fetch images' });
  }
});

// DELETE /api/upload/:filename
router.delete('/upload/:filename', authMiddleware, async (req, res) => {
  try {
    const filename = path.basename(req.params.filename);
    const record = await UploadedImage.findOneAndDelete({ userId: req.userId, filename });
    if (!record) {
      return res.status(404).json({ message: 'Image not found' });
    }

    const filePath = path.join(UPLOAD_DIR, filename);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    return res.json({ message: 'Image deleted successfully' });
  } catch (err) {
    console.error('Delete image error:', err);
    return res.status(500).json({ message: 'Failed to delete image' });
  }
});

module.exports = router;
