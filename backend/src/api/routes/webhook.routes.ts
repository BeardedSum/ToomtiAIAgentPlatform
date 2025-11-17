import { Router } from 'express';
import { authenticateApiKey } from '../../middleware/auth.middleware';

const router = Router();

/**
 * Webhook routes for external integrations
 */

// WhatsApp webhook (Twilio)
router.post('/whatsapp', async (req, res) => {
  res.json({ message: 'WhatsApp webhook handler - TODO' });
});

router.get('/whatsapp', async (req, res) => {
  // Webhook verification endpoint
  res.send(req.query['hub.challenge'] || 'OK');
});

// SMS webhook (Twilio)
router.post('/sms', async (req, res) => {
  res.json({ message: 'SMS webhook handler - TODO' });
});

// Generic webhook endpoint for custom integrations
router.post('/custom/:webhookId', async (req, res) => {
  res.json({ message: 'Custom webhook handler - TODO' });
});

// Test webhook endpoint (requires API key)
router.post('/test', authenticateApiKey, async (req, res) => {
  res.json({
    status: 'success',
    message: 'Webhook test successful',
    receivedData: req.body,
  });
});

export default router;
