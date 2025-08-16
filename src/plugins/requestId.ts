import fp from 'fastify-plugin';
import { randomUUID } from 'crypto';

declare module 'fastify' {
  interface FastifyRequest {
    requestId: string;
  }
}

/**
 * Assigns a unique X-Request-Id to each incoming HTTP request for tracing.
 * If the client provided an X-Request-Id, it is used; otherwise a new one is generated.
 */
export default fp(async (fastify, opts) => {
  fastify.decorateRequest('requestId', '');

  fastify.addHook('onRequest', (request, reply, done) => {
    const existingId = request.headers['x-request-id'] as string;
    const reqId = existingId || randomUUID();
    reply.header('X-Request-Id', reqId);
    request.requestId = reqId;
    done();
  });
});
