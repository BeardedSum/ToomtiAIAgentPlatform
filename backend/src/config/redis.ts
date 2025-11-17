import Redis from 'ioredis';
import logger from '../utils/logger';

class RedisClient {
  private client: Redis;
  private static instance: RedisClient;

  private constructor() {
    const redisUrl = process.env.REDIS_URL || 'redis://localhost:6379';

    this.client = new Redis(redisUrl, {
      maxRetriesPerRequest: 3,
      retryStrategy: (times: number) => {
        const delay = Math.min(times * 50, 2000);
        return delay;
      },
      reconnectOnError: (err: Error) => {
        const targetError = 'READONLY';
        if (err.message.includes(targetError)) {
          return true;
        }
        return false;
      },
    });

    this.setupEventHandlers();
  }

  public static getInstance(): RedisClient {
    if (!RedisClient.instance) {
      RedisClient.instance = new RedisClient();
    }
    return RedisClient.instance;
  }

  public getClient(): Redis {
    return this.client;
  }

  private setupEventHandlers(): void {
    this.client.on('connect', () => {
      logger.info('✅ Redis connected successfully');
    });

    this.client.on('error', (err: Error) => {
      logger.error('❌ Redis error:', err);
    });

    this.client.on('close', () => {
      logger.warn('Redis connection closed');
    });

    this.client.on('reconnecting', () => {
      logger.info('Redis reconnecting...');
    });
  }

  public async connect(): Promise<void> {
    try {
      await this.client.ping();
      logger.info('Redis connection verified');
    } catch (error) {
      logger.error('Redis connection failed:', error);
      throw error;
    }
  }

  public async disconnect(): Promise<void> {
    try {
      await this.client.quit();
      logger.info('Redis disconnected');
    } catch (error) {
      logger.error('Error disconnecting from Redis:', error);
      throw error;
    }
  }

  public async healthCheck(): Promise<boolean> {
    try {
      const result = await this.client.ping();
      return result === 'PONG';
    } catch (error) {
      logger.error('Redis health check failed:', error);
      return false;
    }
  }

  // Helper methods for common operations
  public async set(key: string, value: string, expirySeconds?: number): Promise<void> {
    if (expirySeconds) {
      await this.client.setex(key, expirySeconds, value);
    } else {
      await this.client.set(key, value);
    }
  }

  public async get(key: string): Promise<string | null> {
    return this.client.get(key);
  }

  public async delete(key: string): Promise<void> {
    await this.client.del(key);
  }

  public async exists(key: string): Promise<boolean> {
    const result = await this.client.exists(key);
    return result === 1;
  }

  public async setHash(key: string, data: Record<string, any>): Promise<void> {
    await this.client.hset(key, data);
  }

  public async getHash(key: string): Promise<Record<string, string>> {
    return this.client.hgetall(key);
  }

  public async increment(key: string): Promise<number> {
    return this.client.incr(key);
  }

  public async expire(key: string, seconds: number): Promise<void> {
    await this.client.expire(key, seconds);
  }
}

// Export singleton instance and helper functions
const redisClient = RedisClient.getInstance();

export const redis = redisClient.getClient();

export const connectRedis = async (): Promise<void> => {
  return redisClient.connect();
};

connectRedis.disconnect = async (): Promise<void> => {
  return redisClient.disconnect();
};

export const isRedisHealthy = async (): Promise<boolean> => {
  return redisClient.healthCheck();
};

export default redisClient;
