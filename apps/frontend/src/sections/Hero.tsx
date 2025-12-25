import { Button } from '@/components/ui/button';

interface HeroProps {
  title?: string;
  description?: string;
  primaryCta?: {
    text: string;
    href: string;
  };
  secondaryCta?: {
    text: string;
    href: string;
  };
}

export function Hero({
  title = 'Cloudflare Fullstack Template',
  description = 'A minimal, production-ready fullstack template using Cloudflare Workers, Next.js 15, D1 Database, and R2 Storage, managed with Turborepo.',
  primaryCta = {
    text: 'View Documentation',
    href: 'https://developers.cloudflare.com',
  },
  secondaryCta = {
    text: 'Get Started',
    href: '#quick-start',
  },
}: HeroProps) {
  return (
    <section className="text-center py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
          {title}
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 text-white"
            asChild
          >
            <a href={primaryCta.href} target="_blank" rel="noopener noreferrer">
              {primaryCta.text}
            </a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50"
            asChild
          >
            <a href={secondaryCta.href}>{secondaryCta.text}</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
