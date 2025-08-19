'use client';

import Link from 'next/link';
import ThemeToggle from './ThemeToggle';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 glass">
      <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-extrabold tracking-tight text-purple-700 dark:text-purple-300">
          ✨ TodoApp
        </Link>
        <nav className="flex items-center gap-3">
          <Link
            href="/"
            className={`btn-ghost ${pathname === '/' ? 'underline underline-offset-4' : ''}`}
          >
            Home
          </Link>
          <Link
            href="../Todos/new"
            className={`btn-primary ${pathname?.startsWith('/todos/new') ? 'ring-2 ring-white/70' : ''}`}
          >
            + Add Todo
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
