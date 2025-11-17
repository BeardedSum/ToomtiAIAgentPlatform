import { Router } from 'express';
import { authenticate, authorize } from '../../middleware/auth.middleware';

const router = Router();

/**
 * User routes
 * All routes require authentication
 */

router.get('/profile', authenticate, async (req, res) => {
  res.json({ message: 'Get user profile - TODO' });
});

router.put('/profile', authenticate, async (req, res) => {
  res.json({ message: 'Update user profile - TODO' });
});

router.get('/api-keys', authenticate, async (req, res) => {
  res.json({ message: 'List API keys - TODO' });
});

router.post('/api-keys', authenticate, async (req, res) => {
  res.json({ message: 'Create API key - TODO' });
});

router.delete('/api-keys/:keyId', authenticate, async (req, res) => {
  res.json({ message: 'Delete API key - TODO' });
});

export default router;
