import Anthropic from '@anthropic-ai/sdk';
import logger from '../../utils/logger';

class AnthropicService {
  private client: Anthropic;
  private defaultModel: string;

  constructor() {
    const apiKey = process.env.ANTHROPIC_API_KEY;

    if (!apiKey) {
      throw new Error('ANTHROPIC_API_KEY is not defined');
    }

    this.client = new Anthropic({
      apiKey,
    });

    this.defaultModel = process.env.ANTHROPIC_MODEL || 'claude-3-5-sonnet-20240620';
  }

  /**
   * Send a message to Claude and get a response
   */
  async chat(params: {
    messages: Array<{ role: 'user' | 'assistant'; content: string }>;
    systemPrompt?: string;
    model?: string;
    temperature?: number;
    maxTokens?: number;
  }): Promise<{
    response: string;
    tokensUsed: number;
    finishReason: string;
  }> {
    try {
      const startTime = Date.now();

      const response = await this.client.messages.create({
        model: params.model || this.defaultModel,
        max_tokens: params.maxTokens || 4096,
        temperature: params.temperature ?? 0.7,
        system: params.systemPrompt || 'You are a helpful AI assistant.',
        messages: params.messages,
      });

      const latency = Date.now() - startTime;

      logger.debug('Claude API response', {
        model: params.model || this.defaultModel,
        tokensUsed: response.usage.input_tokens + response.usage.output_tokens,
        latencyMs: latency,
      });

      // Extract text content from response
      const textContent = response.content.find((c) => c.type === 'text');
      const responseText = textContent && 'text' in textContent ? textContent.text : '';

      return {
        response: responseText,
        tokensUsed: response.usage.input_tokens + response.usage.output_tokens,
        finishReason: response.stop_reason || 'end_turn',
      };
    } catch (error) {
      logger.error('Claude API error:', error);
      throw error;
    }
  }

  /**
   * Stream a chat response (for real-time UI updates)
   */
  async *chatStream(params: {
    messages: Array<{ role: 'user' | 'assistant'; content: string }>;
    systemPrompt?: string;
    model?: string;
    temperature?: number;
    maxTokens?: number;
  }): AsyncGenerator<string, void, unknown> {
    try {
      const stream = await this.client.messages.create({
        model: params.model || this.defaultModel,
        max_tokens: params.maxTokens || 4096,
        temperature: params.temperature ?? 0.7,
        system: params.systemPrompt || 'You are a helpful AI assistant.',
        messages: params.messages,
        stream: true,
      });

      for await (const event of stream) {
        if (
          event.type === 'content_block_delta' &&
          event.delta.type === 'text_delta'
        ) {
          yield event.delta.text;
        }
      }
    } catch (error) {
      logger.error('Claude API streaming error:', error);
      throw error;
    }
  }

  /**
   * Validate API key
   */
  async validateApiKey(): Promise<boolean> {
    try {
      await this.client.messages.create({
        model: this.defaultModel,
        max_tokens: 10,
        messages: [{ role: 'user', content: 'test' }],
      });
      return true;
    } catch (error) {
      logger.error('API key validation failed:', error);
      return false;
    }
  }
}

export default new AnthropicService();
