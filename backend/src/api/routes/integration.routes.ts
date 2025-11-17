import { Router } from 'express';
import { authenticate } from '../../middleware/auth.middleware';

const router = Router();

/**
 * Integration routes - all require authentication
 */

router.get('/', authenticate, async (req, res) => {
  res.json({ message: 'List user integrations - TODO' });
});

router.get('/available', authenticate, async (req, res) => {
  res.json({ message: 'List available integration types - TODO' });
});

// WhatsApp integration
router.post('/whatsapp/connect', authenticate, async (req, res) => {
  res.json({ message: 'Connect WhatsApp - TODO' });
});

router.post('/whatsapp/disconnect', authenticate, async (req, res) => {
  res.json({ message: 'Disconnect WhatsApp - TODO' });
});

// SMS integration
router.post('/sms/connect', authenticate, async (req, res) => {
  res.json({ message: 'Connect SMS - TODO' });
});

// Google Sheets integration
router.post('/sheets/connect', authenticate, async (req, res) => {
  res.json({ message: 'Connect Google Sheets - TODO' });
});

router.get('/sheets/callback', async (req, res) => {
  res.json({ message: 'Google OAuth callback - TODO' });
});

// Webhook integration
router.post('/webhook', authenticate, async (req, res) => {
  res.json({ message: 'Create webhook - TODO' });
});

router.get('/webhook', authenticate, async (req, res) => {
  res.json({ message: 'List webhooks - TODO' });
});

router.delete('/webhook/:webhookId', authenticate, async (req, res) => {
  res.json({ message: 'Delete webhook - TODO' });
});

export default router;
