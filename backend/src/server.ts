import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { createServer } from 'http';

// Load environment variables
dotenv.config();

// Import configurations
import { errorHandler } from './middleware/errorHandler';
import { notFoundHandler } from './middleware/notFoundHandler';
import logger from './utils/logger';
import { connectDatabase } from './config/database';
import { connectRedis } from './config/redis';

// Import routes
import authRoutes from './api/routes/auth.routes';
import userRoutes from './api/routes/user.routes';
import agentRoutes from './api/routes/agent.routes';
import deploymentRoutes from './api/routes/deployment.routes';
import integrationRoutes from './api/routes/integration.routes';
import paymentRoutes from './api/routes/payment.routes';
import analyticsRoutes from './api/routes/analytics.routes';
import webhookRoutes from './api/routes/webhook.routes';

class Server {
  public app: Application;
  private server: any;
  private port: number;

  constructor() {
    this.app = express();
    this.port = parseInt(process.env.PORT || '5000', 10);
    this.initializeMiddlewares();
    this.initializeRoutes();
    this.initializeErrorHandling();
  }

  private initializeMiddlewares(): void {
    // Security middleware
    this.app.use(helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'"],
          scriptSrc: ["'self'"],
          imgSrc: ["'self'", 'data:', 'https:'],
        },
      },
      crossOriginEmbedderPolicy: false,
    }));

    // CORS configuration
    const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3000'];
    this.app.use(cors({
      origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
          callback(null, true);
        } else {
          callback(new Error('Not allowed by CORS'));
        }
      },
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
    }));

    // Body parsing middleware
    this.app.use(express.json({ limit: '10mb' }));
    this.app.use(express.urlencoded({ extended: true, limit: '10mb' }));

    // Logging middleware
    if (process.env.NODE_ENV === 'development') {
      this.app.use(morgan('dev'));
    } else {
      this.app.use(morgan('combined', {
        stream: { write: (message) => logger.info(message.trim()) }
      }));
    }

    // Health check endpoint
    this.app.get('/health', (req, res) => {
      res.status(200).json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        environment: process.env.NODE_ENV,
      });
    });
  }

  private initializeRoutes(): void {
    const apiVersion = process.env.API_VERSION || 'v1';
    const baseUrl = `/api/${apiVersion}`;

    // API Routes
    this.app.use(`${baseUrl}/auth`, authRoutes);
    this.app.use(`${baseUrl}/users`, userRoutes);
    this.app.use(`${baseUrl}/agents`, agentRoutes);
    this.app.use(`${baseUrl}/deployments`, deploymentRoutes);
    this.app.use(`${baseUrl}/integrations`, integrationRoutes);
    this.app.use(`${baseUrl}/payments`, paymentRoutes);
    this.app.use(`${baseUrl}/analytics`, analyticsRoutes);
    this.app.use(`${baseUrl}/webhooks`, webhookRoutes);

    // Root endpoint
    this.app.get('/', (req, res) => {
      res.json({
        name: 'Toomti AI Agent Platform API',
        version: '1.0.0',
        description: 'AI Agent Marketplace and Builder for Africa',
        documentation: `${process.env.CLIENT_URL}/docs`,
        status: 'running',
      });
    });
  }

  private initializeErrorHandling(): void {
    // 404 handler
    this.app.use(notFoundHandler);

    // Global error handler
    this.app.use(errorHandler);
  }

  public async start(): Promise<void> {
    try {
      // Connect to databases
      await connectDatabase();
      await connectRedis();

      // Start server
      this.server = createServer(this.app);
      this.server.listen(this.port, () => {
        logger.info(`
╔═══════════════════════════════════════════════════════════════╗
║                                                               ║
║   🚀 TOOMTI AI AGENT PLATFORM - SERVER RUNNING               ║
║                                                               ║
║   Environment: ${process.env.NODE_ENV?.toUpperCase().padEnd(47)}║
║   Port:        ${this.port.toString().padEnd(47)}║
║   URL:         http://localhost:${this.port}${' '.repeat(30)}║
║   API Docs:    http://localhost:${this.port}/api/v1${' '.repeat(21)}║
║                                                               ║
║   Ready to serve AI agents for Africa! 🌍                    ║
║                                                               ║
╚═══════════════════════════════════════════════════════════════╝
        `);
      });

      // Graceful shutdown
      this.setupGracefulShutdown();
    } catch (error) {
      logger.error('Failed to start server:', error);
      process.exit(1);
    }
  }

  private setupGracefulShutdown(): void {
    const gracefulShutdown = async (signal: string) => {
      logger.info(`${signal} received. Starting graceful shutdown...`);

      this.server.close(async () => {
        logger.info('HTTP server closed');

        try {
          // Close database connections
          await connectDatabase.disconnect();
          await connectRedis.disconnect();

          logger.info('Database connections closed');
          logger.info('Graceful shutdown completed');
          process.exit(0);
        } catch (error) {
          logger.error('Error during shutdown:', error);
          process.exit(1);
        }
      });

      // Force shutdown after 30 seconds
      setTimeout(() => {
        logger.error('Forced shutdown after timeout');
        process.exit(1);
      }, 30000);
    };

    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
    process.on('SIGINT', () => gracefulShutdown('SIGINT'));
  }
}

// Start server
const server = new Server();
server.start();

export default server.app;
