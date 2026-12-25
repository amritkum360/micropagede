const express = require('express');
const dns = require('dns');
const Website = require('../models/Website');
const Domain = require('../models/Domain');
const Subscription = require('../models/Subscription');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

const isSubscriptionActive = async (userId) => {
  const sub = await Subscription.findOne({ userId, status: 'active' });
  if (!sub) return false;
  if (new Date(sub.expiresAt) <= new Date()) {
    sub.status = 'expired';
    await sub.save();
    return false;
  }
  return true;
};

// Public routes FIRST (before /:id)

// GET /api/websites/published/:id
router.get('/published/:id', async (req, res) => {
  try {
    const website = await Website.findById(req.params.id);
    if (!website || !website.isPublished) {
      return res.status(404).json({ message: 'Website not found or not published' });
    }
    return res.json(website);
  } catch (err) {
    return res.status(404).json({ message: 'Website not found or not published' });
  }
});

// GET /api/websites/subdomain/:subdomain
router.get('/subdomain/:subdomain', async (req, res) => {
  try {
    const subdomain = String(req.params.subdomain).toLowerCase().trim();
    const website = await Website.findOne({ 'data.subdomain': subdomain, isPublished: true });
    if (!website) {
      return res.status(404).json({ message: 'Website not found or not published' });
    }
    return res.json(website);
  } catch (err) {
    console.error('Subdomain lookup error:', err);
    return res.status(500).json({ message: 'Failed to lookup subdomain' });
  }
});

// GET /api/websites/custom-domain/:domain
router.get('/custom-domain/:domain', async (req, res) => {
  try {
    const domain = String(req.params.domain).toLowerCase().trim();
    const website = await Website.findOne({ 'data.customDomain': domain, isPublished: true });
    if (!website) {
      return res.status(404).json({ message: 'Website not found or not published' });
    }
    const active = await isSubscriptionActive(website.userId);
    if (!active) {
      return res.status(403).json({ message: 'Website subscription has expired' });
    }
    return res.json(website);
  } catch (err) {
    console.error('Custom domain lookup error:', err);
    return res.status(500).json({ message: 'Failed to lookup custom domain' });
  }
});

// GET /api/websites/dns/:domain (real DNS check with fast timeout)
router.get('/dns/:domain', authMiddleware, async (req, res) => {
  const domain = String(req.params.domain)
    .toLowerCase()
    .trim()
    .replace(/^https?:\/\//, '')
    .replace(/\/.*$/, '')
    .replace(/^www\./, '');

  const expectedIps = (process.env.VERCEL_TARGET_IPS || '76.76.21.21,216.198.79.1')
    .split(',')
    .map((ip) => ip.trim())
    .filter(Boolean);

  const isVercelIp = (ip) =>
    expectedIps.includes(ip) ||
    ip.startsWith('216.198.79.') ||
    ip.startsWith('64.29.17.');

  const resolver = new dns.promises.Resolver({ timeout: 2500, tries: 1 });
  resolver.setServers(['1.1.1.1', '8.8.8.8']);

  const withTimeout = (promise, ms = 3500) =>
    Promise.race([
      promise,
      new Promise((_, reject) => setTimeout(() => reject(new Error('DNS_TIMEOUT')), ms)),
    ]);

  let aRecords = [];
  let cnameRecords = [];
  let nsRecords = [];
  try {
    aRecords = await withTimeout(resolver.resolve4(domain));
  } catch {
    aRecords = [];
  }
  try {
    cnameRecords = await withTimeout(resolver.resolveCname(`www.${domain}`));
  } catch {
    cnameRecords = [];
  }
  try {
    nsRecords = await withTimeout(resolver.resolveNs(domain));
  } catch {
    nsRecords = [];
  }

  const aCorrect = aRecords.some(isVercelIp);
  const cnameCorrect = cnameRecords.some((c) => c.toLowerCase().includes('vercel-dns.com'));
  const nsIsVercel = nsRecords.some((n) => n.toLowerCase().includes('vercel-dns.com'));
  const configured = aCorrect || (nsIsVercel && aRecords.length > 0);

  let message;
  if (configured) {
    message = 'DNS configured correctly (pointing to Vercel)';
  } else if (aRecords.length === 0) {
    message = nsIsVercel
      ? `Nameservers point to Vercel, but add ${domain} in Vercel Project → Settings → Domains`
      : `No A record found for ${domain}. Add an A record pointing to ${expectedIps[0]}`;
  } else {
    message = `A record points to ${aRecords.join(', ')} instead of ${expectedIps[0]}`;
  }

  return res.json({
    domain,
    dnsStatus: {
      configured,
      message,
      details: {
        aRecord: {
          found: aRecords.length > 0,
          correct: aCorrect,
          value: aRecords.join(', ') || null,
        },
        cnameRecord: {
          found: cnameRecords.length > 0,
          correct: cnameCorrect,
          value: cnameRecords.join(', ') || null,
        },
        nameservers: nsRecords,
      },
    },
  });
});

// Authenticated CRUD routes

// GET /api/websites
router.get('/', authMiddleware, async (req, res) => {
  try {
    const websites = await Website.find({ userId: req.userId }).sort({ updatedAt: -1 });
    return res.json(websites);
  } catch (err) {
    console.error('Get websites error:', err);
    return res.status(500).json({ message: 'Failed to get websites' });
  }
});

// POST /api/websites
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { name, data } = req.body;
    if (!name || !String(name).trim()) {
      return res.status(400).json({ message: 'Website name is required' });
    }

    const websiteData = data || {};
    if (websiteData.subdomain) {
      websiteData.subdomain = String(websiteData.subdomain).toLowerCase().trim();
    }

    const website = await Website.create({
      userId: req.userId,
      name: String(name).trim(),
      data: websiteData,
      isPublished: false,
      publishedUrl: null,
    });

    if (websiteData.subdomain) {
      const domainSet = {
        userId: req.userId,
        websiteId: website._id,
        subdomain: websiteData.subdomain,
        isPublished: false,
      };
      const domainUpdate = { $set: domainSet };
      if (websiteData.customDomain) {
        domainSet.customDomain = String(websiteData.customDomain).toLowerCase().trim();
      } else {
        domainUpdate.$unset = { customDomain: '' };
      }
      await Domain.findOneAndUpdate({ websiteId: website._id }, domainUpdate, {
        upsert: true,
        new: true,
      });
    }

    return res.status(201).json(website);
  } catch (err) {
    console.error('Create website error:', err);
    return res.status(500).json({ message: 'Failed to save website' });
  }
});

// GET /api/websites/:id
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const website = await Website.findOne({ _id: req.params.id, userId: req.userId });
    if (!website) {
      return res.status(404).json({ message: 'Website not found' });
    }
    return res.json(website);
  } catch (err) {
    return res.status(404).json({ message: 'Website not found' });
  }
});

// PUT /api/websites/:id
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const website = await Website.findOne({ _id: req.params.id, userId: req.userId });
    if (!website) {
      return res.status(404).json({ message: 'Website not found' });
    }

    const previousName = website.name;
    const incomingName = req.body.name !== undefined ? String(req.body.name).trim() : undefined;
    if (incomingName) website.name = incomingName;
    if (req.body.data !== undefined) {
      const nextData = { ...req.body.data };
      if (typeof nextData.subdomain === 'string') {
        nextData.subdomain = nextData.subdomain.toLowerCase().trim();
      }
      if (typeof nextData.customDomain === 'string') {
        nextData.customDomain = nextData.customDomain.toLowerCase().trim() || null;
      }
      // Keep top-level website.name synced when businessName changes in the builder
      if (
        typeof nextData.businessName === 'string' &&
        nextData.businessName.trim() &&
        (!incomingName || incomingName === previousName)
      ) {
        website.name = nextData.businessName.trim();
      }
      website.data = nextData;
      website.markModified('data');
    }

    await website.save();

    const updateDomainSet = {
      userId: req.userId,
      websiteId: website._id,
      isPublished: website.isPublished,
    };
    const updateDomainUnset = {};
    if (website.data?.subdomain) {
      updateDomainSet.subdomain = website.data.subdomain;
    } else {
      updateDomainUnset.subdomain = '';
    }
    if (website.data?.customDomain) {
      updateDomainSet.customDomain = website.data.customDomain;
    } else {
      updateDomainUnset.customDomain = '';
    }
    const domainUpdateObj = { $set: updateDomainSet };
    if (Object.keys(updateDomainUnset).length > 0) {
      domainUpdateObj.$unset = updateDomainUnset;
    }
    await Domain.findOneAndUpdate({ websiteId: website._id }, domainUpdateObj, {
      upsert: true,
      new: true,
    });

    const obj = website.toObject();
    return res.json({ ...obj, website: obj });
  } catch (err) {
    console.error('Update website error:', err);
    return res.status(500).json({ message: 'Failed to update website' });
  }
});

// DELETE /api/websites/:id
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const deleted = await Website.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!deleted) {
      return res.status(404).json({ message: 'Website not found' });
    }
    await Domain.deleteMany({ websiteId: deleted._id });
    return res.json({ message: 'Website deleted successfully' });
  } catch (err) {
    console.error('Delete website error:', err);
    return res.status(500).json({ message: 'Failed to delete website' });
  }
});

// POST /api/websites/:id/publish
router.post('/:id/publish', authMiddleware, async (req, res) => {
  try {
    const active = await isSubscriptionActive(req.userId);
    if (!active) {
      return res.status(403).json({ message: 'Please subscribe to publish your website' });
    }

    const website = await Website.findOne({ _id: req.params.id, userId: req.userId });
    if (!website) {
      return res.status(404).json({ message: 'Website not found' });
    }

    website.isPublished = true;
    website.publishedUrl = `/published/${website._id}`;
    await website.save();
    await Domain.updateMany({ websiteId: website._id }, { isPublished: true });

    return res.json({
      message: 'Website published successfully',
      publishedUrl: website.publishedUrl,
      website,
    });
  } catch (err) {
    console.error('Publish website error:', err);
    return res.status(500).json({ message: 'Failed to publish website' });
  }
});

// POST /api/websites/:id/unpublish
router.post('/:id/unpublish', authMiddleware, async (req, res) => {
  try {
    const website = await Website.findOne({ _id: req.params.id, userId: req.userId });
    if (!website) {
      return res.status(404).json({ message: 'Website not found' });
    }

    website.isPublished = false;
    website.publishedUrl = null;
    await website.save();
    await Domain.updateMany({ websiteId: website._id }, { isPublished: false });

    return res.json({ message: 'Website unpublished successfully', website });
  } catch (err) {
    console.error('Unpublish website error:', err);
    return res.status(500).json({ message: 'Failed to unpublish website' });
  }
});

// POST /api/websites/:id/custom-domain
router.post('/:id/custom-domain', authMiddleware, async (req, res) => {
  try {
    const { customDomain } = req.body;
    if (!customDomain) {
      return res.status(400).json({ message: 'Custom domain is required' });
    }
    const cleanDomain = String(customDomain).toLowerCase().trim();
    const website = await Website.findOne({ _id: req.params.id, userId: req.userId });
    if (!website) {
      return res.status(404).json({ message: 'Website not found' });
    }

    const conflict = await Website.findOne({
      'data.customDomain': cleanDomain,
      _id: { $ne: website._id },
    });
    if (conflict) {
      return res.status(409).json({ message: 'This domain is already connected to another website' });
    }

    website.data = { ...(website.data || {}), customDomain: cleanDomain };
    website.markModified('data');
    await website.save();

    await Domain.findOneAndUpdate(
      { websiteId: website._id },
      { userId: req.userId, websiteId: website._id, customDomain: cleanDomain },
      { upsert: true, new: true }
    );

    return res.json({ message: 'Custom domain saved successfully', website });
  } catch (err) {
    console.error('Set custom domain error:', err);
    return res.status(500).json({ message: 'Failed to set custom domain' });
  }
});

// DELETE /api/websites/:id/custom-domain
router.delete('/:id/custom-domain', authMiddleware, async (req, res) => {
  try {
    const website = await Website.findOne({ _id: req.params.id, userId: req.userId });
    if (!website) {
      return res.status(404).json({ message: 'Website not found' });
    }

    website.data = { ...(website.data || {}), customDomain: null };
    website.markModified('data');
    await website.save();

    await Domain.updateMany({ websiteId: website._id }, { $unset: { customDomain: '' } });

    return res.json({ message: 'Custom domain removed successfully', website });
  } catch (err) {
    console.error('Remove custom domain error:', err);
    return res.status(500).json({ message: 'Failed to remove custom domain' });
  }
});

module.exports = router;
