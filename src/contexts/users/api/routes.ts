import { FastifyInstance } from 'fastify';
import bcrypt from 'bcrypt';
import { UserService } from '../app/UserService';
import { NotFoundError } from '../../../shared/errors';
import { UserDTO, AuthResponse } from '../../../shared/dto';

/**
 * Defines user-related routes: login, create, get, and soft-delete.
 */
export default async function routes(fastify: FastifyInstance) {
  const userService = new UserService(fastify.prisma);

  // Login route (issues JWT tokens)
  fastify.post<{ Body: { email: string; password: string } }>('/login', {
    schema: {
      body: {
        type: 'object',
        required: ['email', 'password'],
        properties: {
          email: { type: 'string', format: 'email' },
          password: { type: 'string', minLength: 8 }
        }
      },
      response: {
        200: {
          type: 'object',
          properties: {
            accessToken: { type: 'string' },
            refreshToken: { type: 'string' }
          }
        }
      }
    }
  }, async (request, reply) => {
    const { email, password } = request.body;
    const user = await fastify.prisma.user.findUnique({ where: { email } });

    if (!user || user.isDeleted) {
      // Do not reveal whether email exists
      throw new NotFoundError('Invalid email or password');
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      throw new NotFoundError('Invalid email or password');
    }

    // Issue JWT tokens. In production, use RS256 and manage refresh token securely.
    const accessToken = fastify.jwt.sign({ sub: user.id }, { expiresIn: '15m' });
    const refreshToken = fastify.jwt.sign({ sub: user.id }, { expiresIn: '7d' });

    const response: AuthResponse = { accessToken, refreshToken };
    reply.send(response);
  });

  // Create user
  fastify.post<{ Body: { email: string; password: string; name: string } }>('/', {
    schema: {
      body: {
        type: 'object',
        required: ['email', 'password', 'name'],
        additionalProperties: false,
        properties: {
          email: { type: 'string', format: 'email' },
          password: { type: 'string', minLength: 8 },
          name: { type: 'string' }
        }
      },
      response: {
        201: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            email: { type: 'string' },
            name: { type: 'string' },
            createdAt: { type: 'string' },
            updatedAt: { type: 'string' }
          }
        }
      }
    }
  }, async (request, reply) => {
    const { email, password, name } = request.body;
    const created = await userService.createUser({ email, password, name });
    reply.code(201).send(created);
  });

  // Get user by ID
  fastify.get<{ Params: { id: string } }>('/:id', {
    schema: {
      params: {
        type: 'object',
        required: ['id'],
        properties: {
          id: { type: 'string' }
        }
      },
      response: {
        200: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            email: { type: 'string' },
            name: { type: 'string' },
            createdAt: { type: 'string' },
            updatedAt: { type: 'string' }
          }
        }
      }
    }
  }, async (request, reply) => {
    const { id } = request.params;
    const user = await userService.getUser(id);
    if (!user) {
      throw new NotFoundError('User not found');
    }
    reply.send(user);
  });

  // Soft-delete user
  fastify.delete<{ Params: { id: string } }>('/:id', async (request, reply) => {
    const { id } = request.params;
    await userService.deleteUser(id);
    reply.status(204).send();
  });
}
