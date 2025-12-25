'use client';

import { createAuthClient } from 'better-auth/react';

// ------------------------------------------------------------
// Better Auth Client - Frontend Integration
// ------------------------------------------------------------

/**
 * このファイルはBetter AuthのReactクライアント設定を提供します。
 *
 * 主な機能:
 * - サインアップ・サインイン
 * - セッション管理
 * - React hooks提供
 * - TypeScript型安全性
 */

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8787',
});

export const { signIn, signUp, signOut, useSession } = authClient;
