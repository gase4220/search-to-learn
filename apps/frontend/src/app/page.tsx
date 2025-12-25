import { Hero } from '../sections/Hero';
import { TechStack } from '../sections/TechStack';
import { QuickStart } from '../sections/QuickStart';
import { AuthExample } from '../sections/AuthExample';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <TechStack />
      <QuickStart />
      <AuthExample />

      <footer className="bg-gray-900 text-gray-300 py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="mb-4">
            Built with{' '}
            <a
              href="https://hono.dev"
              className="text-blue-400 hover:text-blue-300 underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Hono
            </a>
            ,{' '}
            <a
              href="https://nextjs.org"
              className="text-blue-400 hover:text-blue-300 underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Next.js
            </a>
            , and{' '}
            <a
              href="https://developers.cloudflare.com"
              className="text-blue-400 hover:text-blue-300 underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Cloudflare
            </a>
          </p>
          <p className="text-sm text-gray-400">
            © 2025 Cloudflare Fullstack Template. Open source and ready for
            production.
          </p>
        </div>
      </footer>
    </main>
  );
}
