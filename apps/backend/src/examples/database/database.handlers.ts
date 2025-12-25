import { Context } from 'hono';
import { Bindings } from '../../index';
import { drizzle } from 'drizzle-orm/d1';
import { todos } from '../../db/schema';
import { eq } from 'drizzle-orm';
import { CreateTodoRequest } from './database.schemas';

// ------------------------------------------------------------
// Database Example - D1 + Drizzle CRUD Handlers
// ------------------------------------------------------------

/**
 * このファイルはCloudflare D1とDrizzle ORMを使った
 * データベース操作の実装例を提供します。
 * 
 * 主な機能:
 * - レコードの作成・読み取り
 * - Drizzleクエリビルダーの使用方法
 * - エラーハンドリング
 * - 型安全なデータベース操作
 */

/**
 * POST /examples/database
 * 新しいTodoの作成例 - D1への挿入操作
 */
export async function createTodoHandler(c: Context<{ Bindings: Bindings }>) {
  const body = (await c.req.json()) as CreateTodoRequest;
  const db = drizzle(c.env.DB);
  const todoId = `todo_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`;
  const newTodo = {
    id: todoId,
    title: body.title,
    description: body.description,
  };
  await db.insert(todos).values(newTodo);
  const [createdTodo] = await db
    .select()
    .from(todos)
    .where(eq(todos.id, todoId))
    .limit(1);
  return c.json({ data: createdTodo }, 200);
}

/**
 * GET /examples/database
 * すべてのTodoの取得例 - D1からの読み取り操作
 */
export const getTodosHandler = async (c: Context<{ Bindings: Bindings }>) => {
  const db = drizzle(c.env.DB);
  const allTodos = await db.select().from(todos);
  return c.json({ data: allTodos }, 200);
};
