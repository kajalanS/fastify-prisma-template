import pino from 'pino';

/**
 * Global logger instance. In development, uses pretty-print.
 * We don't include requestId here directly; Fastify's logger handles request context.
 */
export const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  transport:
    process.env.NODE_ENV === 'development'
      ? { target: 'pino-pretty', options: { colorize: true } }
      : undefined,
  base: null
});
