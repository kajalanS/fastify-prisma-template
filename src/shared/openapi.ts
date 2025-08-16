import { FastifyInstance } from 'fastify';

/**
 * Sets up Swagger/OpenAPI documentation endpoints.
 * Exposes:
 *  - /openapi.json (raw OpenAPI spec)
 *  - /docs (Swagger UI)
 */
export async function setupSwagger(app: FastifyInstance) {
  app.register(import('@fastify/swagger'), {
    openapi: {
      info: {
        title: 'Fastify API',
        version: '1.0.0',
        description: 'API documentation'
      },
      servers: [{ url: 'http://localhost:3000' }]
    },
    exposeRoute: true
  });

  app.register(import('@fastify/swagger-ui'), {
    routePrefix: '/docs',
    uiConfig: {
      docExpansion: 'full',
      deepLinking: false
    },
    staticCSP: true
  });
}
