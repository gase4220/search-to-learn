import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { createDb } from '../db/client';

export const auth = betterAuth({
  database: drizzleAdapter(createDb, {
    provider: 'sqlite',
  }),
  emailAndPassword: {
    enabled: true,
  },
  // If you want to use social providers, you can add them here
  socialProviders: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID as string,
      clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
    },
  },
});
