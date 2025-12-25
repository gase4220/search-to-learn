'use client';

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from '@/components/ui/card';
import { useState } from 'react';

const initialTodos = [
  {
    id: '1',
    title: 'Set up environment variables',
    description:
      'Copy .env.example to .env and configure your Cloudflare credentials',
    completed: false,
  },
  {
    id: '2',
    title: 'Deploy to Cloudflare',
    description:
      'Run deployment commands to publish your app to Cloudflare Workers',
    completed: false,
  },
  {
    id: '3',
    title: 'Configure D1 database',
    description: 'Set up your database schema and run initial migrations',
    completed: false,
  },
  {
    id: '4',
    title: 'Set up R2 storage',
    description: 'Configure object storage buckets for file uploads',
    completed: false,
  },
  {
    id: '5',
    title: 'Test API endpoints',
    description: 'Verify that your backend API is working correctly',
    completed: false,
  },
];

export function QuickStart() {
  const [todos, setTodos] = useState(initialTodos);

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const completedCount = todos.filter((todo) => todo.completed).length;

  return (
    <section id="quick-start" className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Quick Start Guide
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Follow these steps to get your Cloudflare fullstack application up
            and running. Progress: {completedCount}/{todos.length} completed
          </p>
        </div>

        <div className="space-y-4">
          {todos.map((todo) => (
            <Card
              key={todo.id}
              className={`transition-all duration-300 cursor-pointer hover:shadow-md ${
                todo.completed
                  ? 'border-green-200 bg-green-50'
                  : 'border-gray-200'
              }`}
              onClick={() => toggleTodo(todo.id)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      todo.completed
                        ? 'bg-green-500 border-green-500 text-white'
                        : 'border-gray-300'
                    }`}
                  >
                    {todo.completed && <span className="text-xs">✓</span>}
                  </div>
                  <CardTitle
                    className={`text-lg ${todo.completed ? 'line-through text-gray-500' : ''}`}
                  >
                    {todo.title}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription
                  className={todo.completed ? 'text-gray-400' : ''}
                >
                  {todo.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Card className="inline-block p-6 bg-blue-50 border-blue-200">
            <CardContent className="p-0">
              <div className="text-sm text-blue-600 font-medium mb-2">
                Need help?
              </div>
              <div className="text-blue-800">
                Check out the{' '}
                <a
                  href="https://developers.cloudflare.com/workers/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:no-underline"
                >
                  Cloudflare Workers documentation
                </a>{' '}
                for detailed guides and examples.
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
