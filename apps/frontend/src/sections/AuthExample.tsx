'use client';

import { useState } from 'react';
import { useSession, signIn, signUp, signOut } from '@/lib/auth/auth-client';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

// ------------------------------------------------------------
// Auth Example - Better Auth Frontend Demo
// ------------------------------------------------------------

/**
 * このコンポーネントはBetter Authの使用例を提供します。
 *
 * 機能:
 * - サインアップ・サインイン・サインアウト
 * - セッション状態の表示
 * - 認証フローのデモ
 */

export function AuthExample() {
  const { data: session, isPending } = useSession();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isSignUp) {
        const { data, error } = await signUp.email({
          email,
          password,
          name,
        });

        if (error) {
          console.error('Sign up error:', error);
        } else {
          console.log('Sign up success:', data);
        }
      } else {
        const { data, error } = await signIn.email({
          email,
          password,
        });

        if (error) {
          console.error('Sign in error:', error);
        } else {
          console.log('Sign in success:', data);
        }
      }
    } catch (error) {
      console.error('Auth error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    setLoading(true);
    try {
      await signOut();
    } catch (error) {
      console.error('Sign out error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (isPending) {
    return (
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-md mx-auto">
          <Card>
            <CardContent className="flex items-center justify-center p-8">
              <div className="text-center">Loading...</div>
            </CardContent>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Auth Example
          </h2>
          <p className="text-gray-600">
            Better Auth + Cloudflare Workers integration demo
          </p>
        </div>

        {session?.user ? (
          // 認証済み状態
          <Card>
            <CardHeader>
              <CardTitle>Welcome back!</CardTitle>
              <CardDescription>
                You are successfully authenticated
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <p>
                  <strong>Name:</strong> {session.user.name}
                </p>
                <p>
                  <strong>Email:</strong> {session.user.email}
                </p>
                <p>
                  <strong>Email Verified:</strong>{' '}
                  {session.user.emailVerified ? 'Yes' : 'No'}
                </p>
                {session.user.image && (
                  <img
                    src={session.user.image}
                    alt="Profile"
                    className="w-16 h-16 rounded-full"
                  />
                )}
              </div>
              <Button
                onClick={handleSignOut}
                disabled={loading}
                variant="outline"
                className="w-full"
              >
                {loading ? 'Signing out...' : 'Sign Out'}
              </Button>
            </CardContent>
          </Card>
        ) : (
          // 未認証状態
          <Card>
            <CardHeader>
              <CardTitle>{isSignUp ? 'Create Account' : 'Sign In'}</CardTitle>
              <CardDescription>
                {isSignUp
                  ? 'Create a new account to get started'
                  : 'Sign in to your account'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                {isSignUp && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required={isSignUp}
                    />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <Button type="submit" disabled={loading} className="w-full">
                  {loading
                    ? isSignUp
                      ? 'Creating account...'
                      : 'Signing in...'
                    : isSignUp
                      ? 'Create Account'
                      : 'Sign In'}
                </Button>
              </form>

              <div className="mt-4 text-center">
                <button
                  type="button"
                  onClick={() => setIsSignUp(!isSignUp)}
                  className="text-blue-600 hover:text-blue-800 text-sm"
                >
                  {isSignUp
                    ? 'Already have an account? Sign in'
                    : "Don't have an account? Sign up"}
                </button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </section>
  );
}
