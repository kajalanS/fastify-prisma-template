import fp from 'fastify-plugin';
import routes from './routes';

/**
 * Registers the users API routes under /users.
 */
export default fp(async (fastify) => {
  fastify.register(routes, { prefix: '/' });
});
