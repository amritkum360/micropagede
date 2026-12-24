const express = require('express');
const Domain = require('../models/Domain');
const Website = require('../models/Website');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

// GET /api/domains/check-subdomain/:subdomain
router.get('/check-subdomain/:subdomain', authMiddleware, async (req, res) => {
  try {
    const subdomain = String(req.params.subdomain).toLowerCase().trim();
    if (!subdomain || subdomain.length < 3 || !/^[a-z0-9][a-z0-9-]*[a-z0-9]?$/.test(subdomain)) {
      return res.json({ available: false, message: 'Invalid subdomain format' });
    }

    const reserved = ['www', 'api', 'admin', 'app', 'mail', 'ftp', 'dashboard', 'aboutwebsite'];
    if (reserved.includes(subdomain)) {
      return res.json({ available: false, message: 'This subdomain is reserved' });
    }

    const existing = await Website.findOne({
      'data.subdomain': subdomain,
      userId: { $ne: req.userId },
    });
    if (existing) {
      return res.json({ available: false, message: 'Subdomain is already taken' });
    }
    return res.json({ available: true, message: 'Subdomain is available!' });
  } catch (err) {
    console.error('Check subdomain error:', err);
    return res.status(500).json({ message: 'Failed to check subdomain' });
  }
});

// GET /api/domains/check-custom-domain/:domain
router.get('/check-custom-domain/:domain', authMiddleware, async (req, res) => {
  try {
    const domain = String(req.params.domain).toLowerCase().trim();
    const domainRegex = /^[a-zA-Z0-9][a-zA-Z0-9-]{0,61}[a-zA-Z0-9]?\.[a-zA-Z]{2,}$/;
    if (!domainRegex.test(domain)) {
      return res.json({ available: false, message: 'Invalid domain format (e.g., example.com)' });
    }

    const existing = await Website.findOne({
      'data.customDomain': domain,
      userId: { $ne: req.userId },
    });
    if (existing) {
      return res.json({ available: false, message: 'This domain is already in use' });
    }
    return res.json({ available: true, message: 'Domain is available!' });
  } catch (err) {
    console.error('Check custom domain error:', err);
    return res.status(500).json({ message: 'Failed to check custom domain' });
  }
});

// GET /api/domains
router.get('/', authMiddleware, async (req, res) => {
  try {
    const domains = await Domain.find({ userId: req.userId }).sort({ updatedAt: -1 });
    return res.json(domains);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch domains' });
  }
});

// POST /api/domains
router.post('/', authMiddleware, async (req, res) => {
  try {
    const payload = {
      userId: req.userId,
      websiteId: req.body.websiteId,
      isPublished: Boolean(req.body.isPublished),
    };
    if (req.body.subdomain) payload.subdomain = String(req.body.subdomain).toLowerCase().trim();
    if (req.body.customDomain) payload.customDomain = String(req.body.customDomain).toLowerCase().trim();
    const domain = await Domain.create(payload);
    return res.status(201).json(domain);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to save domain' });
  }
});

// PUT /api/domains/:id
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const domain = await Domain.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      req.body,
      { new: true }
    );
    if (!domain) {
      return res.status(404).json({ message: 'Domain not found' });
    }
    return res.json(domain);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to update domain' });
  }
});

// POST /api/domains/:id/publish
router.post('/:id/publish', authMiddleware, async (req, res) => {
  try {
    const domain = await Domain.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      { isPublished: true },
      { new: true }
    );
    if (!domain) return res.status(404).json({ message: 'Domain not found' });
    return res.json(domain);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to publish domain' });
  }
});

// POST /api/domains/:id/unpublish
router.post('/:id/unpublish', authMiddleware, async (req, res) => {
  try {
    const domain = await Domain.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      { isPublished: false },
      { new: true }
    );
    if (!domain) return res.status(404).json({ message: 'Domain not found' });
    return res.json(domain);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to unpublish domain' });
  }
});

module.exports = router;
