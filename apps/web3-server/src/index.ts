import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { WebSocketServer } from 'ws';

import { serverConfig } from './config/server';
import { connectDB, closeDB } from './config/database';
import { logger } from './utils/logger';
import { WebSocketHandler } from './websocket/WebSocketServer';
import { CleanupService } from './utils/cleanup';
import lobbiesRouter from './routes/lobbies';

async function startServer() {
  try {
    // Connect to database
    await connectDB();

    // Create Express application
    const app = express();
    
    // Middleware
    app.use(cors({
      origin: serverConfig.allowedOrigins,
      credentials: true,
    }));
    app.use(express.json());

    // Health check endpoint
    app.get('/health', (req, res) => {
      res.json({ 
        status: 'ok', 
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
      });
    });

    // API routes
    app.use('/api/lobbies', lobbiesRouter);

    // Create HTTP server
    const server = createServer(app);

    // Create WebSocket server
    const wss = new WebSocketServer({ 
      server,
      path: '/ws'
    });

    // Initialize WebSocket handler
    const wsHandler = new WebSocketHandler(wss);
    wsHandler.initialize();

    // Initialize cleanup service
    const cleanupService = new CleanupService();
    cleanupService.start();

    // Start server
    server.listen(serverConfig.port, () => {
      logger.info(`🚀 Durak Web3 Server started on port ${serverConfig.port}`);
      logger.info(`🌐 WebSocket available at ws://localhost:${serverConfig.port}/ws`);
      logger.info(`🏥 Health check: http://localhost:${serverConfig.port}/health`);
      logger.info(`🎮 Mode: ${serverConfig.nodeEnv}`);
    });

    // Graceful shutdown
    const shutdown = async () => {
      logger.info('🛑 Received shutdown signal, closing server...');
      
      // Stop cleanup service
      cleanupService.stop();
      
      server.close(() => {
        logger.info('📡 HTTP server closed');
      });

      wss.close(() => {
        logger.info('🔌 WebSocket server closed');
      });

      await closeDB();
      process.exit(0);
    };

    process.on('SIGTERM', shutdown);
    process.on('SIGINT', shutdown);

  } catch (error) {
    logger.error('❌ Error starting server:', error);
    process.exit(1);
  }
}

// Handle unhandled errors
process.on('unhandledRejection', (reason, promise) => {
  logger.error('Unhandled rejection:', reason);
});

process.on('uncaughtException', (error) => {
  logger.error('Uncaught exception:', error);
  process.exit(1);
});

// Start server
startServer(); 