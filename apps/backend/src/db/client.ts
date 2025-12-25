import { drizzle } from 'drizzle-orm/d1';
import * as schema from './schema';

// ------------------------------------------------------------

/**
 * このファイルはCloudflare D1データベースとDrizzle ORMを使った
 * 基本的なクライアントを提供します。 bun cf-typegen で D1Database 型が生成されます。
 */

export const createDb = (d1: D1Database) => drizzle(d1, { schema });
