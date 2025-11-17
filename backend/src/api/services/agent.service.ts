import { Agent, AgentStatus, AgentCategory, PricingModel, Prisma } from '@prisma/client';
import { prisma } from '../../config/database';
import { AppError } from '../../middleware/errorHandler';
import logger from '../../utils/logger';
import anthropicService from '../../services/anthropic.service';
import { slugify } from '../../utils/helpers';

interface CreateAgentInput {
  name: string;
  description: string;
  longDescription?: string;
  category: AgentCategory;
  tags?: string[];
  configuration: {
    systemPrompt: string;
    model?: string;
    temperature?: number;
    maxTokens?: number;
  };
  capabilities?: string[];
  languages?: string[];
  pricingModel: PricingModel;
  pricePerUse?: number;
  subscriptionPrice?: number;
  icon?: string;
  coverImage?: string;
}

interface UpdateAgentInput extends Partial<CreateAgentInput> {
  status?: AgentStatus;
}

interface ChatInput {
  message: string;
  conversationId?: string;
  userId?: string;
}

export class AgentService {
  /**
   * List all published agents (marketplace)
   */
  async listAgents(params: {
    category?: AgentCategory;
    search?: string;
    sort?: 'rating' | 'deployments' | 'created' | 'price';
    order?: 'asc' | 'desc';
    page?: number;
    limit?: number;
    featured?: boolean;
  }) {
    try {
      const {
        category,
        search,
        sort = 'created',
        order = 'desc',
        page = 1,
        limit = 20,
        featured,
      } = params;

      // Build where clause
      const where: Prisma.AgentWhereInput = {
        status: AgentStatus.PUBLISHED,
      };

      if (category) {
        where.category = category;
      }

      if (featured !== undefined) {
        where.isFeatured = featured;
      }

      if (search) {
        where.OR = [
          { name: { contains: search, mode: 'insensitive' } },
          { description: { contains: search, mode: 'insensitive' } },
          { tags: { hasSome: [search] } },
        ];
      }

      // Build order by clause
      let orderBy: Prisma.AgentOrderByWithRelationInput = {};
      switch (sort) {
        case 'rating':
          orderBy = { averageRating: order };
          break;
        case 'deployments':
          orderBy = { totalDeployments: order };
          break;
        case 'price':
          orderBy = { subscriptionPrice: order };
          break;
        default:
          orderBy = { createdAt: order };
      }

      // Get total count
      const total = await prisma.agent.count({ where });

      // Get agents
      const agents = await prisma.agent.findMany({
        where,
        orderBy,
        skip: (page - 1) * limit,
        take: limit,
        include: {
          creator: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              company: true,
              avatar: true,
            },
          },
          _count: {
            select: {
              deployments: true,
              reviews: true,
            },
          },
        },
      });

      return {
        agents,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
      };
    } catch (error) {
      logger.error('Error listing agents:', error);
      throw error;
    }
  }

  /**
   * Get agent by ID or slug
   */
  async getAgent(identifier: string, includeStats = true) {
    try {
      const agent = await prisma.agent.findFirst({
        where: {
          OR: [{ id: identifier }, { slug: identifier }],
        },
        include: {
          creator: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              company: true,
              avatar: true,
              bio: true,
            },
          },
          _count: includeStats
            ? {
                select: {
                  deployments: true,
                  reviews: true,
                },
              }
            : undefined,
          reviews: includeStats
            ? {
                take: 5,
                orderBy: { createdAt: 'desc' },
                include: {
                  user: {
                    select: {
                      id: true,
                      firstName: true,
                      lastName: true,
                      avatar: true,
                    },
                  },
                },
              }
            : undefined,
        },
      });

      if (!agent) {
        throw new AppError('Agent not found', 404);
      }

      return agent;
    } catch (error) {
      logger.error('Error getting agent:', error);
      throw error;
    }
  }

  /**
   * Create a new agent
   */
  async createAgent(userId: string, data: CreateAgentInput) {
    try {
      // Verify user is a builder or admin
      const user = await prisma.user.findUnique({ where: { id: userId } });

      if (!user || (user.role !== 'BUILDER' && user.role !== 'ADMIN')) {
        throw new AppError('Only builders can create agents', 403);
      }

      // Generate unique slug
      const baseSlug = slugify(data.name);
      let slug = baseSlug;
      let counter = 1;

      while (await prisma.agent.findUnique({ where: { slug } })) {
        slug = `${baseSlug}-${counter}`;
        counter++;
      }

      // Validate pricing
      if (data.pricingModel === PricingModel.PAY_PER_USE && !data.pricePerUse) {
        throw new AppError('Price per use is required for pay-per-use model', 400);
      }

      if (data.pricingModel === PricingModel.SUBSCRIPTION && !data.subscriptionPrice) {
        throw new AppError('Subscription price is required for subscription model', 400);
      }

      // Create agent
      const agent = await prisma.agent.create({
        data: {
          name: data.name,
          slug,
          description: data.description,
          longDescription: data.longDescription,
          category: data.category,
          tags: data.tags || [],
          configuration: data.configuration as any,
          capabilities: data.capabilities || ['chat'],
          languages: data.languages || ['en'],
          pricingModel: data.pricingModel,
          pricePerUse: data.pricePerUse,
          subscriptionPrice: data.subscriptionPrice,
          icon: data.icon,
          coverImage: data.coverImage,
          creatorId: userId,
          status: AgentStatus.DRAFT,
        },
      });

      logger.info('Agent created', { agentId: agent.id, userId });

      return agent;
    } catch (error) {
      logger.error('Error creating agent:', error);
      throw error;
    }
  }

  /**
   * Update an agent
   */
  async updateAgent(agentId: string, userId: string, data: UpdateAgentInput) {
    try {
      // Get agent and verify ownership
      const agent = await prisma.agent.findUnique({
        where: { id: agentId },
      });

      if (!agent) {
        throw new AppError('Agent not found', 404);
      }

      // Check if user owns the agent or is admin
      const user = await prisma.user.findUnique({ where: { id: userId } });

      if (agent.creatorId !== userId && user?.role !== 'ADMIN') {
        throw new AppError('You do not have permission to update this agent', 403);
      }

      // Update slug if name changed
      let slug = agent.slug;
      if (data.name && data.name !== agent.name) {
        slug = slugify(data.name);
        let counter = 1;

        while (await prisma.agent.findFirst({ where: { slug, NOT: { id: agentId } } })) {
          slug = `${slugify(data.name)}-${counter}`;
          counter++;
        }
      }

      // Update agent
      const updatedAgent = await prisma.agent.update({
        where: { id: agentId },
        data: {
          ...data,
          slug,
          configuration: data.configuration as any,
          updatedAt: new Date(),
        },
      });

      logger.info('Agent updated', { agentId, userId });

      return updatedAgent;
    } catch (error) {
      logger.error('Error updating agent:', error);
      throw error;
    }
  }

  /**
   * Delete an agent
   */
  async deleteAgent(agentId: string, userId: string) {
    try {
      // Get agent and verify ownership
      const agent = await prisma.agent.findUnique({
        where: { id: agentId },
        include: { _count: { select: { deployments: true } } },
      });

      if (!agent) {
        throw new AppError('Agent not found', 404);
      }

      // Check if user owns the agent or is admin
      const user = await prisma.user.findUnique({ where: { id: userId } });

      if (agent.creatorId !== userId && user?.role !== 'ADMIN') {
        throw new AppError('You do not have permission to delete this agent', 403);
      }

      // Check if agent has active deployments
      if (agent._count.deployments > 0) {
        throw new AppError(
          'Cannot delete agent with active deployments. Please remove all deployments first.',
          400
        );
      }

      // Delete agent
      await prisma.agent.delete({
        where: { id: agentId },
      });

      logger.info('Agent deleted', { agentId, userId });
    } catch (error) {
      logger.error('Error deleting agent:', error);
      throw error;
    }
  }

  /**
   * Publish an agent
   */
  async publishAgent(agentId: string, userId: string) {
    try {
      const agent = await this.updateAgent(agentId, userId, {
        status: AgentStatus.PUBLISHED,
      });

      await prisma.agent.update({
        where: { id: agentId },
        data: { publishedAt: new Date() },
      });

      return agent;
    } catch (error) {
      logger.error('Error publishing agent:', error);
      throw error;
    }
  }

  /**
   * Chat with an agent
   */
  async chat(agentId: string, chatInput: ChatInput, deploymentId?: string) {
    try {
      // Get agent
      const agent = await this.getAgent(agentId, false);

      if (agent.status !== AgentStatus.PUBLISHED) {
        throw new AppError('Agent is not published', 400);
      }

      // Get or create conversation
      let conversation;
      if (chatInput.conversationId) {
        conversation = await prisma.conversation.findUnique({
          where: { id: chatInput.conversationId },
          include: {
            messages: {
              orderBy: { createdAt: 'asc' },
              take: 20, // Last 20 messages for context
            },
          },
        });

        if (!conversation) {
          throw new AppError('Conversation not found', 404);
        }
      } else {
        // Create new conversation
        conversation = await prisma.conversation.create({
          data: {
            deploymentId: deploymentId || agentId, // Use agentId if no deployment
            externalUserId: chatInput.userId,
            channel: 'web',
            messages: {
              create: [],
            },
          },
          include: {
            messages: true,
          },
        });
      }

      // Build message history for Claude
      const messages = conversation.messages.map((msg) => ({
        role: msg.role as 'user' | 'assistant',
        content: msg.content,
      }));

      // Add new user message
      messages.push({
        role: 'user',
        content: chatInput.message,
      });

      // Get agent configuration
      const config = agent.configuration as any;
      const systemPrompt = config.systemPrompt || 'You are a helpful AI assistant.';

      // Call Claude API
      const startTime = Date.now();
      const { response, tokensUsed } = await anthropicService.chat({
        messages,
        systemPrompt,
        model: config.model,
        temperature: config.temperature,
        maxTokens: config.maxTokens,
      });
      const latencyMs = Date.now() - startTime;

      // Save user message
      await prisma.message.create({
        data: {
          conversationId: conversation.id,
          role: 'user',
          content: chatInput.message,
        },
      });

      // Save assistant response
      await prisma.message.create({
        data: {
          conversationId: conversation.id,
          role: 'assistant',
          content: response,
          tokensUsed,
          latencyMs,
        },
      });

      // Update agent interaction count
      await prisma.agent.update({
        where: { id: agentId },
        data: {
          totalInteractions: { increment: 1 },
        },
      });

      // Update deployment if provided
      if (deploymentId) {
        await prisma.deployment.update({
          where: { id: deploymentId },
          data: {
            totalInteractions: { increment: 1 },
            currentMonthUsage: { increment: 1 },
            lastUsedAt: new Date(),
          },
        });
      }

      logger.info('Chat completed', {
        agentId,
        conversationId: conversation.id,
        tokensUsed,
        latencyMs,
      });

      return {
        conversationId: conversation.id,
        response,
        metadata: {
          tokensUsed,
          latencyMs,
        },
      };
    } catch (error) {
      logger.error('Error in chat:', error);
      throw error;
    }
  }

  /**
   * Add a review to an agent
   */
  async addReview(
    agentId: string,
    userId: string,
    data: { rating: number; title?: string; comment?: string }
  ) {
    try {
      // Verify agent exists
      const agent = await this.getAgent(agentId, false);

      // Check if user has already reviewed
      const existingReview = await prisma.review.findUnique({
        where: {
          agentId_userId: {
            agentId,
            userId,
          },
        },
      });

      if (existingReview) {
        throw new AppError('You have already reviewed this agent', 400);
      }

      // Validate rating
      if (data.rating < 1 || data.rating > 5) {
        throw new AppError('Rating must be between 1 and 5', 400);
      }

      // Create review
      const review = await prisma.review.create({
        data: {
          agentId,
          userId,
          rating: data.rating,
          title: data.title,
          comment: data.comment,
        },
      });

      // Update agent rating
      const reviews = await prisma.review.findMany({
        where: { agentId },
      });

      const averageRating =
        reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

      await prisma.agent.update({
        where: { id: agentId },
        data: {
          averageRating,
          totalReviews: reviews.length,
        },
      });

      logger.info('Review added', { agentId, userId, rating: data.rating });

      return review;
    } catch (error) {
      logger.error('Error adding review:', error);
      throw error;
    }
  }

  /**
   * Get agent reviews
   */
  async getReviews(agentId: string, page = 1, limit = 10) {
    try {
      const total = await prisma.review.count({ where: { agentId } });

      const reviews = await prisma.review.findMany({
        where: { agentId },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
        include: {
          user: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              avatar: true,
            },
          },
        },
      });

      return {
        reviews,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
      };
    } catch (error) {
      logger.error('Error getting reviews:', error);
      throw error;
    }
  }
}

export default new AgentService();
