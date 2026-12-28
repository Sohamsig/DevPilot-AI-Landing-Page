'use client';

import { useMemo, useState } from 'react';
import {
  Bot,
  CalendarDays,
  ChevronDown,
  ChevronUp,
  CircleDot,
  Clock3,
  FolderKanban,
  Layers3,
  Search,
} from 'lucide-react';

import { agents, assignedTasks, projects } from '@/lib/mockData';
import type { Project } from '@/lib/types';

type ProjectFilter = 'all' | Project['status'];

const filters: { label: string; value: ProjectFilter }[] = [
  { label: 'All projects', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Draft', value: 'draft' },
  { label: 'Completed', value: 'completed' },
];

const statusStyles: Record<Project['status'], string> = {
  active: 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400',
  draft: 'border-amber-500/20 bg-amber-500/10 text-amber-400',
  completed: 'border-sky-500/20 bg-sky-500/10 text-sky-400',
};

function formatDate(value: string) {
  return new Date(value).toISOString().slice(0, 10);
}

export default function ProjectsPage() {
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [search, setSearch] = useState('');
  const [expandedProject, setExpandedProject] = useState<string | null>(null);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesFilter = filter === 'all' || project.status === filter;
      const matchesSearch =
        project.name.toLowerCase().includes(search.toLowerCase()) ||
        project.description?.toLowerCase().includes(search.toLowerCase());

      return matchesFilter && matchesSearch;
    });
  }, [filter, search]);

  const activeCount = projects.filter((project) => project.status === 'active').length;
  const draftCount = projects.filter((project) => project.status === 'draft').length;
  const completedCount = projects.filter(
    (project) => project.status === 'completed',
  ).length;

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">
      {/* Page heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
            <FolderKanban size={16} />
            <span>Workspace / Projects</span>
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Projects
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Track project progress, assigned agents, and engineering tasks.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-xs text-muted-foreground">
          <Layers3 size={15} />
          <span>Demo workspace · Mock data</span>
        </div>
      </section>

      {/* Summary cards */}
      <section className="grid gap-4 sm:grid-cols-3">
        <SummaryCard
          label="Total projects"
          value={projects.length}
          icon={<FolderKanban size={18} />}
          detail="Across this workspace"
        />
        <SummaryCard
          label="Active projects"
          value={activeCount}
          icon={<CircleDot size={18} />}
          detail="Currently in progress"
        />
        <SummaryCard
          label="Draft projects"
          value={draftCount}
          icon={<Clock3 size={18} />}
          detail={`${completedCount} completed`}
        />
      </section>

      {/* Filters */}
      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => setFilter(item.value)}
                aria-pressed={filter === item.value}
                className={`rounded-lg px-3 py-2 text-sm transition-colors ${
                  filter === item.value
                    ? 'bg-violet-500/15 text-violet-300'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <label className="flex h-10 w-full items-center gap-2 rounded-lg border border-border bg-card px-3 sm:max-w-xs">
            <Search size={16} className="shrink-0 text-muted-foreground" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search projects..."
              aria-label="Search projects"
              className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
          </label>
        </div>

        {/* Project list */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-xl border border-border bg-card px-6 py-12 text-center">
            <FolderKanban
              size={28}
              className="mx-auto mb-3 text-muted-foreground"
            />
            <h3 className="font-medium text-foreground">No projects found</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Try another search or status filter.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 lg:grid-cols-2">
            {filteredProjects.map((project) => {
              const agent = agents.find(
                (item) => item.id === project.agentId,
              );
              const tasks = assignedTasks.filter(
                (task) => task.projectId === project.id,
              );
              const completedTasks = tasks.filter(
                (task) => task.status === 'completed',
              ).length;
              const inProgressTasks = tasks.filter(
                (task) => task.status === 'in_progress',
              ).length;
              const progress =
                tasks.length === 0
                  ? 0
                  : Math.round((completedTasks / tasks.length) * 100);
              const isExpanded = expandedProject === project.id;

              return (
                <article
                  key={project.id}
                  className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-violet-500/30"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet-500/10 text-violet-300">
                        <FolderKanban size={19} />
                      </div>
                      <div className="min-w-0">
                        <h3 className="truncate font-semibold text-foreground">
                          {project.name}
                        </h3>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {project.id}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-1 text-xs font-medium capitalize ${statusStyles[project.status]}`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <p className="mt-4 min-h-10 text-sm leading-5 text-muted-foreground">
                    {project.description || 'No project description provided.'}
                  </p>

                  {/* Progress */}
                  <div className="mt-5 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">
                        Task completion
                      </span>
                      <span className="font-medium tabular-nums text-foreground">
                        {progress}%
                      </span>
                    </div>
                    <div
                      className="h-2 overflow-hidden rounded-full bg-muted"
                      role="progressbar"
                      aria-label={`${project.name} task completion`}
                      aria-valuenow={progress}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div
                        className="h-full rounded-full bg-violet-400 transition-all"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Task statistics */}
                  <div className="mt-4 grid grid-cols-3 gap-2 border-y border-border py-4">
                    <div>
                      <p className="text-lg font-semibold tabular-nums text-foreground">
                        {tasks.length}
                      </p>
                      <p className="text-xs text-muted-foreground">Tasks</p>
                    </div>
                    <div>
                      <p className="text-lg font-semibold tabular-nums text-foreground">
                        {inProgressTasks}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        In progress
                      </p>
                    </div>
                    <div>
                      <p className="text-lg font-semibold tabular-nums text-foreground">
                        {completedTasks}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Completed
                      </p>
                    </div>
                  </div>

                  {/* Assignment and date */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cyan-500/10 text-cyan-300">
                        <Bot size={14} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] text-muted-foreground">
                          Assigned agent
                        </p>
                        <p className="truncate text-xs font-medium text-foreground">
                          {agent?.name ?? 'Unassigned'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <CalendarDays size={13} />
                      <span>{formatDate(project.createdAt)}</span>
                    </div>
                  </div>

                  {/* Expand details */}
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedProject(isExpanded ? null : project.id)
                    }
                    aria-expanded={isExpanded}
                    className="mt-5 flex w-full items-center justify-between border-t border-border pt-4 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span>Project details</span>
                    {isExpanded ? (
                      <ChevronUp size={16} />
                    ) : (
                      <ChevronDown size={16} />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="mt-3 space-y-3">
                      {tasks.length === 0 ? (
                        <p className="text-sm text-muted-foreground">
                          No tasks assigned to this project.
                        </p>
                      ) : (
                        tasks.map((task) => (
                          <div
                            key={task.id}
                            className="flex items-start justify-between gap-3 rounded-lg bg-muted/40 p-3"
                          >
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-foreground">
                                {task.title}
                              </p>
                              <p className="mt-1 text-xs text-muted-foreground">
                                {task.id}
                              </p>
                            </div>
                            <span className="shrink-0 text-xs capitalize text-muted-foreground">
                              {task.status.replace('_', ' ')}
                            </span>
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

function SummaryCard({
  label,
  value,
  icon,
  detail,
}: {
  label: string;
  value: number;
  icon: React.ReactNode;
  detail: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{label}</p>
        <span className="text-violet-300">{icon}</span>
      </div>
      <p className="mt-3 text-3xl font-semibold tabular-nums text-foreground">
        {value}
      </p>
      <p className="mt-1 text-xs text-muted-foreground">{detail}</p>
    </div>
  );
}