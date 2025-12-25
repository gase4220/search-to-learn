import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import { customLogger } from './middleware';
import { OpenAPIHono } from '@hono/zod-openapi';
import { database } from './examples/database/database.routes';
import { storage } from './examples/storage/storage.routes';
import { swaggerUI } from '@hono/swagger-ui';
import { auth } from './lib/auth';

export type Bindings = {
  // D1
  DB: D1Database;
  // R2
  BUCKET: R2Bucket;
  // 🚨 Do not add secrets variables here 🚨
};

const app = new OpenAPIHono<{ Bindings: Bindings }>();

// CORS middleware
app.use(
  '*',
  cors({
    origin: ['http://localhost:3000', 'https://your-frontend-domain.com'], // Add your frontend domains
    allowHeaders: ['Content-Type', 'Authorization'],
    allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  })
);
// global middleware
app.use('*', logger(customLogger));

// auth
app.on(['POST', 'GET'], '/api/auth/*', (c) => auth.handler(c.req.raw));

// Routes - Examples
app.route('/examples/database', database);
app.route('/examples/storage', storage);

// swagger ui
app.doc('/developer/doc', {
  openapi: '3.0.0',
  info: {
    version: '1.0.0',
    title: 'Cloudflare Fullstack Template API',
    description: 'Cloudflare エコシステムの実用的な使用例を提供するAPI',
  },
  servers: [{ url: '/api' }],
});
app.get('/developer/ui', swaggerUI({ url: '/developer/doc' }));

export default app;
