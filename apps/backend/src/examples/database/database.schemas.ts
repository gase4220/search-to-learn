import { z } from '@hono/zod-openapi';

// ------------------------------------------------------------
// Database Example - D1 + Drizzle CRUD操作のサンプル実装
// ------------------------------------------------------------

/**
 * このファイルはCloudflare D1データベースとDrizzle ORMを使った
 * 基本的なCRUD操作の実装例を提供します。
 * 
 * 含まれる機能:
 * - Zodスキーマによるバリデーション
 * - OpenAPI仕様との統合
 * - TypeScript型安全性
 */

export const TodoSchema = z
  .object({
    id: z.string().openapi({
      description: 'Unique identifier for the todo',
      example: 'todo_123',
    }),
    title: z.string().openapi({
      description: 'Title of the todo',
      example: 'Complete project documentation',
    }),
    description: z.string().openapi({
      description: 'Detailed description of the todo',
      example: 'Write comprehensive documentation for the API endpoints',
    }),
    createdAt: z.string().openapi({
      description: 'ISO timestamp when the todo was created',
      example: '2024-01-01T12:00:00Z',
    }),
    updatedAt: z.string().openapi({
      description: 'ISO timestamp when the todo was last updated',
      example: '2024-01-01T12:00:00Z',
    }),
  })
  .openapi('Todo');

export const CreateTodoRequestSchema = z
  .object({
    title: z.string().min(1).openapi({
      description: 'Title of the todo',
      example: 'Complete project documentation',
    }),
    description: z.string().min(1).openapi({
      description: 'Detailed description of the todo',
      example: 'Write comprehensive documentation for the API endpoints',
    }),
  })
  .openapi('CreateTodoRequest');

export const TodoResponseSchema = z
  .object({
    data: TodoSchema,
  })
  .openapi('TodoResponse');

export const TodosListResponseSchema = z
  .object({
    data: z.array(TodoSchema),
  })
  .openapi('TodosListResponse');

export type Todo = z.infer<typeof TodoSchema>;
export type CreateTodoRequest = z.infer<typeof CreateTodoRequestSchema>;
export type TodoResponse = z.infer<typeof TodoResponseSchema>;
export type TodosListResponse = z.infer<typeof TodosListResponseSchema>;
