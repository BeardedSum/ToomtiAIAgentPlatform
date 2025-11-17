import { Router } from 'express';
import { authenticate } from '../../middleware/auth.middleware';
import { paymentLimiter } from '../../middleware/rateLimiter';

const router = Router();

/**
 * Payment routes
 */

// Subscription routes
router.post('/subscribe', authenticate, paymentLimiter, async (req, res) => {
  res.json({ message: 'Create subscription - TODO' });
});

router.get('/subscriptions', authenticate, async (req, res) => {
  res.json({ message: 'List user subscriptions - TODO' });
});

router.post('/subscriptions/:subscriptionId/cancel', authenticate, async (req, res) => {
  res.json({ message: 'Cancel subscription - TODO' });
});

// One-time payments
router.post('/charge', authenticate, paymentLimiter, async (req, res) => {
  res.json({ message: 'Create one-time charge - TODO' });
});

// Payment history
router.get('/history', authenticate, async (req, res) => {
  res.json({ message: 'Get payment history - TODO' });
});

router.get('/history/:paymentId', authenticate, async (req, res) => {
  res.json({ message: 'Get payment details - TODO' });
});

// Payment methods
router.get('/methods', authenticate, async (req, res) => {
  res.json({ message: 'List payment methods - TODO' });
});

router.post('/methods', authenticate, async (req, res) => {
  res.json({ message: 'Add payment method - TODO' });
});

router.delete('/methods/:methodId', authenticate, async (req, res) => {
  res.json({ message: 'Remove payment method - TODO' });
});

// Flutterwave webhook
router.post('/webhooks/flutterwave', async (req, res) => {
  res.json({ message: 'Flutterwave webhook handler - TODO' });
});

// Stripe webhook
router.post('/webhooks/stripe', async (req, res) => {
  res.json({ message: 'Stripe webhook handler - TODO' });
});

export default router;
