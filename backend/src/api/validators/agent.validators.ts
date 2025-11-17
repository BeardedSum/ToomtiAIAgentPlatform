import { z } from 'zod';
import { AgentCategory, PricingModel } from '@prisma/client';

// Create agent schema
export const createAgentSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name is too long'),
  description: z
    .string()
    .min(10, 'Description must be at least 10 characters')
    .max(500, 'Description is too long'),
  longDescription: z.string().max(5000).optional(),
  category: z.nativeEnum(AgentCategory, {
    errorMap: () => ({ message: 'Invalid category' }),
  }),
  tags: z.array(z.string()).optional(),
  configuration: z.object({
    systemPrompt: z
      .string()
      .min(10, 'System prompt must be at least 10 characters')
      .max(4000, 'System prompt is too long'),
    model: z.string().optional(),
    temperature: z.number().min(0).max(1).optional(),
    maxTokens: z.number().min(100).max(8192).optional(),
  }),
  capabilities: z.array(z.string()).optional(),
  languages: z.array(z.string()).optional(),
  pricingModel: z.nativeEnum(PricingModel),
  pricePerUse: z.number().min(0).optional(),
  subscriptionPrice: z.number().min(0).optional(),
  icon: z.string().url().optional(),
  coverImage: z.string().url().optional(),
});

// Update agent schema
export const updateAgentSchema = createAgentSchema.partial();

// List agents query schema
export const listAgentsQuerySchema = z.object({
  category: z.nativeEnum(AgentCategory).optional(),
  search: z.string().optional(),
  sort: z.enum(['rating', 'deployments', 'created', 'price']).optional(),
  order: z.enum(['asc', 'desc']).optional(),
  page: z.coerce.number().min(1).optional(),
  limit: z.coerce.number().min(1).max(100).optional(),
  featured: z.coerce.boolean().optional(),
});

// Chat schema
export const chatSchema = z.object({
  message: z.string().min(1, 'Message cannot be empty').max(4000, 'Message is too long'),
  conversationId: z.string().uuid().optional(),
  userId: z.string().optional(),
});

// Review schema
export const reviewSchema = z.object({
  rating: z.number().min(1).max(5),
  title: z.string().max(100).optional(),
  comment: z.string().max(1000).optional(),
});

// Export types
export type CreateAgentInput = z.infer<typeof createAgentSchema>;
export type UpdateAgentInput = z.infer<typeof updateAgentSchema>;
export type ListAgentsQuery = z.infer<typeof listAgentsQuerySchema>;
export type ChatInput = z.infer<typeof chatSchema>;
export type ReviewInput = z.infer<typeof reviewSchema>;
