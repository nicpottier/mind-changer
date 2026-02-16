'use client';

import Link from 'next/link';

interface HeaderProps {
  showBack?: boolean;
  backHref?: string;
}

export function Header({ showBack = false, backHref = '/' }: HeaderProps) {
  return (
    <header className="border-b border-stone-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-3">
          {showBack && (
            <Link
              href={backHref}
              className="mr-2 flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-sm font-medium text-stone-600 transition-colors hover:bg-stone-100 hover:text-stone-900"
            >
              <span aria-hidden="true">&larr;</span>
              <span>Back</span>
            </Link>
          )}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl" role="img" aria-label="Mind Changer logo">
              &#129504;
            </span>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-stone-900">
                Mind Changer
              </h1>
              <p className="hidden text-xs text-stone-500 sm:block">
                Practice the art of changing minds
              </p>
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
}
