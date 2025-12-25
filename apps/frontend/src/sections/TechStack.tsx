import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const techStackData = [
  {
    name: 'Cloudflare Workers',
    description:
      'Serverless compute platform for building and deploying applications at the edge',
    url: 'https://developers.cloudflare.com/workers/',
  },
  {
    name: 'Next.js 15',
    description:
      'React framework with App Router, streaming, and optimized performance',
    url: 'https://nextjs.org/docs',
  },
  {
    name: 'Hono',
    description:
      'Fast, lightweight web framework for building APIs and web applications',
    url: 'https://hono.dev/',
  },
  {
    name: 'D1 Database',
    description:
      "Cloudflare's serverless SQLite database for edge applications",
    url: 'https://developers.cloudflare.com/d1/',
  },
  {
    name: 'R2 Storage',
    description:
      'Object storage service compatible with S3 API for file storage',
    url: 'https://developers.cloudflare.com/r2/',
  },
  {
    name: 'Drizzle ORM',
    description: 'TypeScript ORM for SQL databases with excellent type safety',
    url: 'https://orm.drizzle.team/',
  },
  {
    name: 'TailwindCSS',
    description: 'Utility-first CSS framework for rapid UI development',
    url: 'https://tailwindcss.com/docs',
  },
  {
    name: 'Turborepo',
    description:
      'High-performance build system for JavaScript and TypeScript monorepos',
    url: 'https://turbo.build/repo/docs',
  },
];

export function TechStack() {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Built with Modern Technologies
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            This template leverages cutting-edge tools and services to provide a
            scalable, performant foundation for your next project.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {techStackData.map((tech) => (
            <Card
              key={tech.name}
              className="hover:shadow-lg transition-shadow duration-300"
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{tech.name}</CardTitle>
                  <Badge variant="secondary">Latest</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">
                  {tech.description}
                </CardDescription>
                <a
                  href={tech.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 font-medium text-sm inline-flex items-center"
                >
                  View Documentation →
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
