import { Router } from 'express';
import agentController from '../controllers/agent.controller';
import { authenticate, authorize, optionalAuth } from '../../middleware/auth.middleware';
import { chatLimiter } from '../../middleware/rateLimiter';

const router = Router();

/**
 * @route   GET /api/v1/agents
 * @desc    List all agents (marketplace)
 * @access  Public
 */
router.get('/', optionalAuth, agentController.listAgents);

/**
 * @route   GET /api/v1/agents/:identifier
 * @desc    Get agent details by ID or slug
 * @access  Public
 */
router.get('/:identifier', optionalAuth, agentController.getAgent);

/**
 * @route   GET /api/v1/agents/:agentId/reviews
 * @desc    Get agent reviews
 * @access  Public
 */
router.get('/:agentId/reviews', agentController.getReviews);

/**
 * @route   POST /api/v1/agents
 * @desc    Create a new agent
 * @access  Private - BUILDER/ADMIN
 */
router.post(
  '/',
  authenticate,
  authorize('BUILDER', 'ADMIN'),
  agentController.createAgent
);

/**
 * @route   PUT /api/v1/agents/:agentId
 * @desc    Update an agent
 * @access  Private - BUILDER/ADMIN (owner)
 */
router.put(
  '/:agentId',
  authenticate,
  authorize('BUILDER', 'ADMIN'),
  agentController.updateAgent
);

/**
 * @route   DELETE /api/v1/agents/:agentId
 * @desc    Delete an agent
 * @access  Private - BUILDER/ADMIN (owner)
 */
router.delete(
  '/:agentId',
  authenticate,
  authorize('BUILDER', 'ADMIN'),
  agentController.deleteAgent
);

/**
 * @route   POST /api/v1/agents/:agentId/publish
 * @desc    Publish an agent to marketplace
 * @access  Private - BUILDER/ADMIN (owner)
 */
router.post(
  '/:agentId/publish',
  authenticate,
  authorize('BUILDER', 'ADMIN'),
  agentController.publishAgent
);

/**
 * @route   POST /api/v1/agents/:agentId/chat
 * @desc    Chat with an agent
 * @access  Public (rate limited)
 */
router.post('/:agentId/chat', chatLimiter, agentController.chat);

/**
 * @route   POST /api/v1/agents/:agentId/reviews
 * @desc    Add a review to an agent
 * @access  Private
 */
router.post('/:agentId/reviews', authenticate, agentController.addReview);

export default router;
