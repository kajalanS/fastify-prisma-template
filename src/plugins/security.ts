import fp from 'fastify-plugin';
import fastifyHelmet from '@fastify/helmet';
import fastifyRateLimit from '@fastify/rate-limit';
import fastifyCors from '@fastify/cors';
import fastifyJwt from '@fastify/jwt';
import fs from 'fs';
import path from 'path';

/**
 * Registers security-related plugins:
 * - helmet for setting HTTP headers
 * - rate-limit to prevent abuse
 * - CORS with configurable origin
 * - JWT auth (RS256 by default, fallback to HS256)
 */
export default fp(async (fastify, opts) => {
  // Helmet: secure HTTP headers
  await fastify.register(fastifyHelmet);

  // Rate limiting
  await fastify.register(fastifyRateLimit, {
    max: process.env.RATE_LIMIT_MAX ? parseInt(process.env.RATE_LIMIT_MAX) : 100,
    timeWindow: '1 minute'
  });

  // CORS configuration
  await fastify.register(fastifyCors, {
    origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : [],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
  });

  // JWT authentication
  if (process.env.JWT_PUBLIC_KEY && process.env.JWT_PRIVATE_KEY) {
    // RS256 with provided key pair
    const publicKey = fs.readFileSync(path.resolve(process.env.JWT_PUBLIC_KEY), 'utf8');
    const privateKey = fs.readFileSync(path.resolve(process.env.JWT_PRIVATE_KEY), 'utf8');
    await fastify.register(fastifyJwt, {
      secret: {
        public: publicKey,
        private: privateKey
      },
      sign: { algorithm: 'RS256', expiresIn: '15m' },
      verify: { algorithms: ['RS256'] }
    });
  } else {
    // Fallback to symmetric (HS256)
    await fastify.register(fastifyJwt, {
      secret: process.env.JWT_SECRET || 'default_secret_for_dev',
      sign: { algorithm: 'HS256', expiresIn: '15m' },
      verify: { algorithms: ['HS256'] }
    });
  }
});
