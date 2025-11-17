import { Router } from 'express';
import { authenticate, authorize, optionalAuth } from '../../middleware/auth.middleware';

const router = Router();

/**
 * Agent marketplace and builder routes
 */

// Public routes
router.get('/', optionalAuth, async (req, res) => {
  res.json({ message: 'List all agents in marketplace - TODO' });
});

router.get('/:agentId', optionalAuth, async (req, res) => {
  res.json({ message: 'Get agent details - TODO' });
});

router.get('/:agentId/reviews', async (req, res) => {
  res.json({ message: 'Get agent reviews - TODO' });
});

// Protected routes - require authentication
router.post('/', authenticate, authorize('BUILDER', 'ADMIN'), async (req, res) => {
  res.json({ message: 'Create new agent - TODO' });
});

router.put('/:agentId', authenticate, authorize('BUILDER', 'ADMIN'), async (req, res) => {
  res.json({ message: 'Update agent - TODO' });
});

router.delete('/:agentId', authenticate, authorize('BUILDER', 'ADMIN'), async (req, res) => {
  res.json({ message: 'Delete agent - TODO' });
});

router.post('/:agentId/publish', authenticate, authorize('BUILDER', 'ADMIN'), async (req, res) => {
  res.json({ message: 'Publish agent to marketplace - TODO' });
});

router.post('/:agentId/chat', authenticate, async (req, res) => {
  res.json({ message: 'Chat with agent - TODO' });
});

router.post('/:agentId/reviews', authenticate, async (req, res) => {
  res.json({ message: 'Submit agent review - TODO' });
});

export default router;
