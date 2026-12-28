
'use client';

import { useMemo, useState } from 'react';
import {
  Bot,
  Search,
  Activity,
  CircleCheck,
  Clock3,
  Pause,
  Square,
  FolderKanban,
  PlayCircle,
  ArrowUpRight,
  CalendarDays,
  Zap,
} from 'lucide-react';

import {
  agents,
  assignedTasks,
  projects,
  runs,
  activities,
} from '@/lib/mockData';

import type { Agent } from '@/lib/types';

type StatusFilter = 'all' | 'active' | 'paused' | 'stopped';

const statusStyles: Record<Agent['status'], string> = {
  active: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  paused: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  stopped: 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20',
};

const taskStatusStyles = {
  pending: 'text-zinc-400 bg-zinc-500/10',
  in_progress: 'text-cyan-400 bg-cyan-500/10',
  completed: 'text-emerald-400 bg-emerald-500/10',
};

const priorityStyles = {
  low: 'text-zinc-400',
  medium: 'text-amber-400',
  high: 'text-rose-400',
};

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function AgentWorkspacePage() {
  const [selectedAgentId, setSelectedAgentId] = useState(agents[0].id);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const selectedAgent =
    agents.find((agent) => agent.id === selectedAgentId) ?? agents[0];

  const filteredAgents = useMemo(() => {
    return agents.filter((agent) => {
      const matchesStatus =
        statusFilter === 'all' || agent.status === statusFilter;

      const matchesSearch =
        agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        agent.description?.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesStatus && matchesSearch;
    });
  }, [statusFilter, searchQuery]);

  const agentTasks = assignedTasks.filter(
    (task) => task.agentId === selectedAgent.id
  );

  const agentProjects = projects.filter(
    (project) => project.agentId === selectedAgent.id
  );

  const agentRuns = runs
    .filter((run) => run.agentId === selectedAgent.id)
    .slice(0, 3);

  const agentActivities = activities
    .filter((activity) => activity.actorId === selectedAgent.id)
    .slice(0, 4);

  const completedTasks = agentTasks.filter(
    (task) => task.status === 'completed'
  ).length;

  const inProgressTasks = agentTasks.filter(
    (task) => task.status === 'in_progress'
  ).length;

  const activeCount = agents.filter(
    (agent) => agent.status === 'active'
  ).length;

  const handleAgentSelection = (agentId: string) => {
    setSelectedAgentId(agentId);
  };

  return (
    <main className="space-y-6 pb-10">
      {/* Header */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
            <span>Workspace</span>
            <span>/</span>
            <span className="text-foreground">Agent Workspace</span>
          </div>

          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Agent Workspace
          </h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Monitor your AI agents, assignments, and execution activity.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="text-xs text-muted-foreground">
            Demo workspace
          </span>
        </div>
      </section>

      {/* Summary cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          label="Total agents"
          value={agents.length}
          icon={Bot}
          description="Registered agents"
        />
        <SummaryCard
          label="Active agents"
          value={activeCount}
          icon={Activity}
          description="Currently marked active"
          accent="text-emerald-400"
        />
        <SummaryCard
          label="Tasks in progress"
          value={assignedTasks.filter(
            (task) => task.status === 'in_progress'
          ).length}
          icon={Clock3}
          description="Across all agents"
          accent="text-cyan-400"
        />
        <SummaryCard
          label="Completed tasks"
          value={assignedTasks.filter(
            (task) => task.status === 'completed'
          ).length}
          icon={CircleCheck}
          description="Across all agents"
          accent="text-violet-400"
        />
      </section>

      {/* Main workspace */}
      <section className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[340px_minmax(0,1fr)]">
        {/* Agent list */}
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <div className="border-b border-border p-4">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-foreground">Your agents</h2>
              <span className="rounded-md bg-secondary px-2 py-1 text-xs text-muted-foreground">
                {filteredAgents.length} agents
              </span>
            </div>

            <div className="relative mt-4">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <input
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search agents..."
                aria-label="Search agents"
                className="h-10 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-violet-400"
              />
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {(['all', 'active', 'paused', 'stopped'] as const).map(
                (filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setStatusFilter(filter)}
                    className={`rounded-md px-2.5 py-1.5 text-xs font-medium capitalize transition-colors ${
                      statusFilter === filter
                        ? 'bg-violet-500/15 text-violet-300'
                        : 'bg-secondary text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {filter}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="divide-y divide-border">
            {filteredAgents.map((agent) => {
              const isSelected = selectedAgent.id === agent.id;
              const taskCount = assignedTasks.filter(
                (task) => task.agentId === agent.id
              ).length;

              return (
                <button
                  key={agent.id}
                  type="button"
                  onClick={() => handleAgentSelection(agent.id)}
                  aria-pressed={isSelected}
                  className={`w-full p-4 text-left transition-colors ${
                    isSelected
                      ? 'bg-violet-500/[0.08] border-l-2 border-l-violet-400'
                      : 'border-l-2 border-l-transparent hover:bg-secondary/50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-violet-500/20 bg-violet-500/10 text-violet-300">
                      <Bot size={20} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="truncate text-sm font-medium text-foreground">
                          {agent.name}
                        </span>
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-medium capitalize ${statusStyles[agent.status]}`}
                        >
                          {agent.status}
                        </span>
                      </div>

                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                        {agent.description}
                      </p>

                      <div className="mt-3 flex items-center justify-between text-[11px] text-muted-foreground">
                        <span>{taskCount} assigned tasks</span>
                        <span className="flex items-center gap-1">
                          View details <ArrowUpRight size={12} />
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}

            {filteredAgents.length === 0 && (
              <div className="p-8 text-center text-sm text-muted-foreground">
                No agents match your search.
              </div>
            )}
          </div>
        </div>

        {/* Selected agent details */}
        <div className="min-w-0 space-y-5">
          {/* Agent profile */}
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-violet-500/20 bg-violet-500/10 text-violet-300">
                  <Bot size={28} />
                </div>

                <div>
                  <h2 className="text-lg font-semibold text-foreground">
                    {selectedAgent.name}
                  </h2>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {selectedAgent.id}
                  </p>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                    {selectedAgent.description}
                  </p>
                </div>
              </div>

              <span
                className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium capitalize ${statusStyles[selectedAgent.status]}`}
              >
                {selectedAgent.status === 'active' && <Activity size={13} />}
                {selectedAgent.status === 'paused' && <Pause size={13} />}
                {selectedAgent.status === 'stopped' && <Square size={11} />}
                {selectedAgent.status}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-border pt-5 sm:grid-cols-4">
              <DetailMetric
                label="Assigned tasks"
                value={agentTasks.length}
              />
              <DetailMetric
                label="In progress"
                value={inProgressTasks}
              />
              <DetailMetric
                label="Completed"
                value={completedTasks}
              />
              <DetailMetric
                label="Projects"
                value={agentProjects.length}
              />
            </div>
          </div>

          {/* Tasks */}
          <div className="rounded-xl border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border p-4">
              <div className="flex items-center gap-2">
                <FolderKanban size={17} className="text-violet-400" />
                <h3 className="font-semibold text-foreground">
                  Assigned tasks
                </h3>
              </div>
              <span className="text-xs text-muted-foreground">
                {agentTasks.length} total
              </span>
            </div>

            <div className="divide-y divide-border">
              {agentTasks.length > 0 ? (
                agentTasks.map((task) => {
                  const project = projects.find(
                    (item) => item.id === task.projectId
                  );

                  return (
                    <div
                      key={task.id}
                      className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-foreground">
                          {task.title}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {project?.name ?? 'Unknown project'}
                        </p>
                        {task.description && (
                          <p className="mt-1 text-xs text-muted-foreground">
                            {task.description}
                          </p>
                        )}
                      </div>

                      <div className="flex shrink-0 items-center gap-3">
                        <span
                          className={`text-[11px] font-medium capitalize ${priorityStyles[task.priority]}`}
                        >
                          {task.priority}
                        </span>
                        <span
                          className={`rounded-md px-2 py-1 text-[11px] font-medium ${taskStatusStyles[task.status]}`}
                        >
                          {task.status.replace('_', ' ')}
                        </span>
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="p-6 text-center text-sm text-muted-foreground">
                  No tasks assigned to this agent.
                </p>
              )}
            </div>
          </div>

          {/* Projects and runs */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div className="rounded-xl border border-border bg-card">
              <div className="flex items-center gap-2 border-b border-border p-4">
                <FolderKanban size={16} className="text-cyan-400" />
                <h3 className="font-semibold text-foreground">
                  Assigned projects
                </h3>
              </div>

              <div className="space-y-3 p-4">
                {agentProjects.length > 0 ? (
                  agentProjects.map((project) => (
                    <div
                      key={project.id}
                      className="rounded-lg border border-border bg-background p-3"
                    >
                      <p className="text-sm font-medium text-foreground">
                        {project.name}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {project.description}
                      </p>
                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-[11px] text-muted-foreground">
                          Created {formatDate(project.createdAt)}
                        </span>
                        <span className="rounded-md bg-secondary px-2 py-1 text-[10px] capitalize text-muted-foreground">
                          {project.status}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No projects assigned.
                  </p>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card">
              <div className="flex items-center gap-2 border-b border-border p-4">
                <PlayCircle size={16} className="text-violet-400" />
                <h3 className="font-semibold text-foreground">
                  Recent runs
                </h3>
              </div>

              <div className="divide-y divide-border">
                {agentRuns.length > 0 ? (
                  agentRuns.map((run) => (
                    <div key={run.id} className="p-4">
                      <p className="text-sm font-medium text-foreground">
                        {run.name}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {formatDate(run.startTime)}
                      </p>
                      <span
                        className={`mt-2 inline-block rounded-md px-2 py-1 text-[10px] font-medium capitalize ${
                          run.status === 'completed'
                            ? 'bg-emerald-500/10 text-emerald-400'
                            : run.status === 'failed'
                              ? 'bg-rose-500/10 text-rose-400'
                              : 'bg-cyan-500/10 text-cyan-400'
                        }`}
                      >
                        {run.status}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="p-4 text-sm text-muted-foreground">
                    No execution runs recorded.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Activity */}
          <div className="rounded-xl border border-border bg-card">
            <div className="flex items-center gap-2 border-b border-border p-4">
              <Zap size={17} className="text-amber-400" />
              <h3 className="font-semibold text-foreground">
                Agent activity
              </h3>
            </div>

            <div className="divide-y divide-border">
              {agentActivities.length > 0 ? (
                agentActivities.map((activity) => (
                  <div
                    key={activity.id}
                    className="flex items-start gap-3 p-4"
                  >
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
                      <Activity size={15} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-foreground">
                        {activity.message ?? 'Activity recorded'}
                      </p>
                      <p className="mt-1 text-xs capitalize text-muted-foreground">
                        {activity.type} · {activity.entity}
                      </p>
                    </div>
                    <span className="shrink-0 text-[11px] text-muted-foreground">
                      {formatDate(activity.createdAt)}
                    </span>
                  </div>
                ))
              ) : (
                <p className="p-5 text-sm text-muted-foreground">
                  No activity recorded for this agent.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Demo notice */}
      <div className="flex items-start gap-3 rounded-lg border border-border bg-secondary/30 p-4">
        <CalendarDays
          size={17}
          className="mt-0.5 shrink-0 text-muted-foreground"
        />
        <p className="text-xs leading-relaxed text-muted-foreground">
          This is a demonstration workspace. Agent statuses, tasks, projects,
          runs, and activity are displayed from static mock data. No real agent
          execution or backend operations are connected.
        </p>
      </div>
    </main>
  );
}

function SummaryCard({
  label,
  value,
  icon: Icon,
  description,
  accent = 'text-violet-400',
}: {
  label: string;
  value: number;
  icon: React.ElementType;
  description: string;
  accent?: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">{label}</span>
        <Icon size={18} className={accent} />
      </div>
      <p className="mt-3 text-2xl font-semibold tabular-nums text-foreground">
        {value}
      </p>
      <p className="mt-1 text-xs text-muted-foreground">{description}</p>
    </div>
  );
}

function DetailMetric({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div>
      <p className="text-xl font-semibold tabular-nums text-foreground">
        {value}
      </p>
      <p className="mt-1 text-xs text-muted-foreground">{label}</p>
    </div>
  );
}
