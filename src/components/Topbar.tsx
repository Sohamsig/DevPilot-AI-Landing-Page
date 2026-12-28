'use client';

import { usePathname } from 'next/navigation';
import { Bell, ChevronRight, Search } from 'lucide-react';
import { demoUser } from '@/lib/mockData';

const pageTitles: Record<string, string> = {
  '/': 'Overview',
  '/agent': 'Agent Workspace',
  '/projects': 'Projects',
  '/runs': 'Runs',
  '/proposals': 'Proposals',
  '/settings': 'Settings',
};

export default function Topbar() {
  const pathname = usePathname();

  const pageTitle =
    pageTitles[pathname] ??
    Object.entries(pageTitles).find(
      ([path]) => path !== '/' && pathname.startsWith(`${path}/`),
    )?.[1] ??
    'Workspace';

  const initials = demoUser.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/95 pl-16 pr-5 backdrop-blur sm:px-8">
      {/* Page title and breadcrumb */}
      <div className="flex min-w-0 items-center gap-2">
        <span className="hidden text-sm text-muted-foreground sm:inline">
          Workspace
        </span>

        <ChevronRight
          size={15}
          className="hidden text-muted-foreground sm:block"
          aria-hidden="true"
        />

        <h1 className="truncate text-base font-semibold tracking-tight text-foreground">
          {pageTitle}
        </h1>
      </div>

      {/* Right-side actions */}
      <div className="flex items-center gap-3 sm:gap-5">
        {/* Search display — mock UI */}
        <div
          aria-label="Search workspace (demo)"
          className="hidden h-9 w-52 items-center gap-2 rounded-lg border border-border bg-muted/50 px-3 text-muted-foreground md:flex"
        >
          <Search size={16} aria-hidden="true" />
          <span className="flex-1 text-xs">Search workspace...</span>
          <kbd className="rounded border border-border px-1.5 py-0.5 text-[10px]">
            Ctrl K
          </kbd>
        </div>

        {/* Notification display — mock UI */}
        <div
          aria-label="Notifications (demo)"
          className="relative flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground"
        >
          <Bell size={19} aria-hidden="true" />
          <span
            className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-violet-400"
            aria-hidden="true"
          />
        </div>

        {/* Demo user */}
        <div className="flex items-center gap-2.5 border-l border-border pl-3 sm:pl-5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-500/15 text-xs font-semibold text-violet-300">
            {initials}
          </div>

          <div className="hidden min-w-0 sm:block">
            <p className="truncate text-sm font-medium text-foreground">
              {demoUser.name}
            </p>
            <p className="text-xs capitalize text-muted-foreground">
              {demoUser.role}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}