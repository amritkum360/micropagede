const express = require('express');
const SslRequest = require('../models/SslRequest');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

// POST /api/ssl/request
router.post('/request', authMiddleware, async (req, res) => {
  try {
    const { websiteId, domain } = req.body;
    if (!websiteId || !domain) {
      return res.status(400).json({ message: 'websiteId and domain are required' });
    }

    const cleanDomain = String(domain).toLowerCase().trim();
    const record = await SslRequest.findOneAndUpdate(
      { domain: cleanDomain },
      { userId: req.userId, websiteId, domain: cleanDomain, status: 'pending' },
      { upsert: true, new: true }
    );

    console.log(`[LOCAL MOCK SSL] SSL request saved for ${cleanDomain} (status: pending)`);

    return res.json({
      message: 'SSL request submitted (mocked locally)',
      hasRequest: true,
      status: record.status,
    });
  } catch (err) {
    console.error('SSL request error:', err);
    return res.status(500).json({ message: 'Failed to request SSL certificate' });
  }
});

// GET /api/ssl/status/:domain
router.get('/status/:domain', authMiddleware, async (req, res) => {
  try {
    const cleanDomain = String(req.params.domain).toLowerCase().trim();
    const record = await SslRequest.findOne({ domain: cleanDomain });
    if (!record) {
      return res.json({ hasRequest: false, status: null });
    }
    return res.json({ hasRequest: true, status: record.status });
  } catch (err) {
    console.error('SSL status error:', err);
    return res.status(500).json({ message: 'Failed to check SSL status' });
  }
});

module.exports = router;
