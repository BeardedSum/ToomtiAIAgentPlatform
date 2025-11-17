import { Request, Response, NextFunction } from 'express';
import agentService from '../services/agent.service';
import {
  createAgentSchema,
  updateAgentSchema,
  listAgentsQuerySchema,
  chatSchema,
  reviewSchema,
} from '../validators/agent.validators';

export class AgentController {
  /**
   * List all agents (marketplace)
   * GET /api/v1/agents
   */
  async listAgents(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const query = listAgentsQuerySchema.parse(req.query);

      const result = await agentService.listAgents(query);

      res.status(200).json({
        status: 'success',
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get agent by ID or slug
   * GET /api/v1/agents/:identifier
   */
  async getAgent(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { identifier } = req.params;

      const agent = await agentService.getAgent(identifier);

      res.status(200).json({
        status: 'success',
        data: { agent },
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Create a new agent
   * POST /api/v1/agents
   */
  async createAgent(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) {
        return next(new Error('User not authenticated'));
      }

      const validatedData = createAgentSchema.parse(req.body);

      const agent = await agentService.createAgent(req.user.userId, validatedData);

      res.status(201).json({
        status: 'success',
        message: 'Agent created successfully',
        data: { agent },
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Update an agent
   * PUT /api/v1/agents/:agentId
   */
  async updateAgent(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) {
        return next(new Error('User not authenticated'));
      }

      const { agentId } = req.params;
      const validatedData = updateAgentSchema.parse(req.body);

      const agent = await agentService.updateAgent(
        agentId,
        req.user.userId,
        validatedData
      );

      res.status(200).json({
        status: 'success',
        message: 'Agent updated successfully',
        data: { agent },
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Delete an agent
   * DELETE /api/v1/agents/:agentId
   */
  async deleteAgent(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) {
        return next(new Error('User not authenticated'));
      }

      const { agentId } = req.params;

      await agentService.deleteAgent(agentId, req.user.userId);

      res.status(200).json({
        status: 'success',
        message: 'Agent deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Publish an agent
   * POST /api/v1/agents/:agentId/publish
   */
  async publishAgent(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) {
        return next(new Error('User not authenticated'));
      }

      const { agentId } = req.params;

      const agent = await agentService.publishAgent(agentId, req.user.userId);

      res.status(200).json({
        status: 'success',
        message: 'Agent published successfully',
        data: { agent },
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Chat with an agent
   * POST /api/v1/agents/:agentId/chat
   */
  async chat(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { agentId } = req.params;
      const validatedData = chatSchema.parse(req.body);

      const result = await agentService.chat(agentId, validatedData);

      res.status(200).json({
        status: 'success',
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get agent reviews
   * GET /api/v1/agents/:agentId/reviews
   */
  async getReviews(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { agentId } = req.params;
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;

      const result = await agentService.getReviews(agentId, page, limit);

      res.status(200).json({
        status: 'success',
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Add a review
   * POST /api/v1/agents/:agentId/reviews
   */
  async addReview(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) {
        return next(new Error('User not authenticated'));
      }

      const { agentId } = req.params;
      const validatedData = reviewSchema.parse(req.body);

      const review = await agentService.addReview(
        agentId,
        req.user.userId,
        validatedData
      );

      res.status(201).json({
        status: 'success',
        message: 'Review added successfully',
        data: { review },
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new AgentController();
