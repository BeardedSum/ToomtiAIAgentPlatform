import { Router } from 'express';
import { authenticate, authorize } from '../../middleware/auth.middleware';

const router = Router();

/**
 * Analytics routes - all require authentication
 */

// Overview analytics
router.get('/overview', authenticate, async (req, res) => {
  res.json({ message: 'Get analytics overview - TODO' });
});

// Agent analytics
router.get('/agents/:agentId', authenticate, async (req, res) => {
  res.json({ message: 'Get agent analytics - TODO' });
});

router.get('/agents/:agentId/interactions', authenticate, async (req, res) => {
  res.json({ message: 'Get agent interaction metrics - TODO' });
});

router.get('/agents/:agentId/performance', authenticate, async (req, res) => {
  res.json({ message: 'Get agent performance metrics - TODO' });
});

// Revenue analytics
router.get('/revenue', authenticate, async (req, res) => {
  res.json({ message: 'Get revenue analytics - TODO' });
});

router.get('/revenue/breakdown', authenticate, async (req, res) => {
  res.json({ message: 'Get revenue breakdown by agent - TODO' });
});

// User activity
router.get('/activity', authenticate, async (req, res) => {
  res.json({ message: 'Get user activity metrics - TODO' });
});

// Platform-wide analytics (admin only)
router.get('/platform/stats', authenticate, authorize('ADMIN'), async (req, res) => {
  res.json({ message: 'Get platform statistics - TODO' });
});

router.get('/platform/users', authenticate, authorize('ADMIN'), async (req, res) => {
  res.json({ message: 'Get user analytics - TODO' });
});

router.get('/platform/agents', authenticate, authorize('ADMIN'), async (req, res) => {
  res.json({ message: 'Get agent analytics - TODO' });
});

export default router;
