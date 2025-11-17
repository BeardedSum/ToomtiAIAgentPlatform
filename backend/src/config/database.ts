import { PrismaClient } from '@prisma/client';
import logger from '../utils/logger';

class Database {
  private prisma: PrismaClient;
  private static instance: Database;

  private constructor() {
    this.prisma = new PrismaClient({
      log: process.env.NODE_ENV === 'development'
        ? ['query', 'error', 'warn']
        : ['error'],
    });

    this.setupEventHandlers();
  }

  public static getInstance(): Database {
    if (!Database.instance) {
      Database.instance = new Database();
    }
    return Database.instance;
  }

  public getClient(): PrismaClient {
    return this.prisma;
  }

  private setupEventHandlers(): void {
    this.prisma.$on('query' as never, (e: any) => {
      if (process.env.NODE_ENV === 'development') {
        logger.debug(`Query: ${e.query}`);
        logger.debug(`Duration: ${e.duration}ms`);
      }
    });

    this.prisma.$on('error' as never, (e: any) => {
      logger.error('Prisma error:', e);
    });
  }

  public async connect(): Promise<void> {
    try {
      await this.prisma.$connect();
      logger.info('✅ Database connected successfully');
    } catch (error) {
      logger.error('❌ Database connection failed:', error);
      throw error;
    }
  }

  public async disconnect(): Promise<void> {
    try {
      await this.prisma.$disconnect();
      logger.info('Database disconnected');
    } catch (error) {
      logger.error('Error disconnecting from database:', error);
      throw error;
    }
  }

  public async healthCheck(): Promise<boolean> {
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      return true;
    } catch (error) {
      logger.error('Database health check failed:', error);
      return false;
    }
  }
}

// Export singleton instance and helper functions
const db = Database.getInstance();

export const prisma = db.getClient();

export const connectDatabase = async (): Promise<void> => {
  return db.connect();
};

connectDatabase.disconnect = async (): Promise<void> => {
  return db.disconnect();
};

export const isDatabaseHealthy = async (): Promise<boolean> => {
  return db.healthCheck();
};

export default db;
