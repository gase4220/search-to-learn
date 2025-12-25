import { OpenAPIHono, createRoute } from '@hono/zod-openapi';
import { Bindings } from '../../index';
import {
  CreateTodoRequestSchema,
  TodoResponseSchema,
  TodosListResponseSchema,
} from './database.schemas';
import { createTodoHandler, getTodosHandler } from './database.handlers';

// ------------------------------------------------------------
// Database Example - D1 + Drizzle CRUD Routes
// ------------------------------------------------------------

/**
 * このファイルはCloudflare D1データベースとDrizzle ORMを使った
 * CRUD操作のルート定義例を提供します。
 * 
 * 含まれる機能:
 * - OpenAPIルート定義
 * - Zodバリデーション統合
 * - Swagger UI自動生成
 */

const database = new OpenAPIHono<{ Bindings: Bindings }>();

// POST /examples/database - Create a new todo (データベース挿入例)
const createTodoRoute = createRoute({
  method: 'post',
  path: '/',
  request: {
    body: {
      content: {
        'application/json': { schema: CreateTodoRequestSchema },
      },
    },
  },
  responses: {
    200: {
      description: 'Todo created successfully',
      content: { 'application/json': { schema: TodoResponseSchema } },
    },
  },
  tags: ['Database Examples'],
});

// GET /examples/database - Get all todos (データベース読み取り例)
const getTodosRoute = createRoute({
  method: 'get',
  path: '/',
  responses: {
    200: {
      content: { 'application/json': { schema: TodosListResponseSchema } },
      description: 'Todos retrieved successfully',
    },
  },
  tags: ['Database Examples'],
});

database.openapi(createTodoRoute, createTodoHandler);
database.openapi(getTodosRoute, getTodosHandler);

export { database };
