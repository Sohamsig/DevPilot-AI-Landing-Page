
import Link from 'next/link';
import {
  Activity,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  CircleDot,
  Clock3,
  FolderKanban,
  GitBranch,
  Play,
  Sparkles,
  Terminal,
  XCircle,
  Zap,
} from 'lucide-react';

import {
  activities,
  agents,
  assignedTasks,
  overviewStats,
  projects,
  runs,
} from '@/lib/mockData';

const statCards = [
  {
    label: 'Total agents',
    value: overviewStats.totalAgents,
    detail: `${overviewStats.activeAgents} currently active`,
    icon: Bot,
    percentage: (overviewStats.activeAgents / overviewStats.totalAgents) * 100,
    color: 'text-violet-300',
    bar: 'bg-violet-400',
  },
  {
    label: 'Active projects',
    value: overviewStats.activeProjects,
    detail: `of ${overviewStats.totalProjects} total projects`,
    icon: FolderKanban,
    percentage:
      (overviewStats.activeProjects / overviewStats.totalProjects) * 100,
    color: 'text-cyan-300',
    bar: 'bg-cyan-400',
  },
  {
    label: 'Tasks in progress',
    value: overviewStats.inProgressTasks,
    detail: `${overviewStats.totalTasks} total assigned tasks`,
    icon: GitBranch,
    percentage:
      (overviewStats.inProgressTasks / overviewStats.totalTasks) * 100,
    color: 'text-amber-300',
    bar: 'bg-amber-400',
  },
  {
    label: 'Completed runs',
    value: overviewStats.completedRuns,
    detail: `${overviewStats.totalRuns} total executions`,
    icon: Terminal,
    percentage:
      (overviewStats.completedRuns / overviewStats.totalRuns) * 100,
    color: 'text-emerald-300',
    bar: 'bg-emerald-400',
  },
];

function formatDate(date: string) {
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
  }).format(new Date(date));
}

function getAgentName(agentId: string) {
  return agents.find((agent) => agent.id === agentId)?.name ?? 'Unknown agent';
}

function getProjectName(projectId: string) {
  return (
    projects.find((project) => project.id === projectId)?.name ??
    'Unknown project'
  );
}

function getStatusStyles(status: string) {
  switch (status) {
    case 'active':
    case 'completed':
      return 'border-emerald-400/20 bg-emerald-400/10 text-emerald-300';
    case 'in_progress':
    case 'running':
      return 'border-cyan-400/20 bg-cyan-400/10 text-cyan-300';
    case 'paused':
    case 'pending':
      return 'border-amber-400/20 bg-amber-400/10 text-amber-300';
    case 'failed':
    case 'stopped':
      return 'border-red-400/20 bg-red-400/10 text-red-300';
    default:
      return 'border-border bg-muted text-muted-foreground';
  }
}

function getActivityIcon(type: string) {
  switch (type) {
    case 'creation':
      return <Sparkles size={15} />;
    case 'assignment':
      return <GitBranch size={15} />;
    case 'completion':
      return <CheckCircle2 size={15} />;
    case 'modification':
      return <Activity size={15} />;
    default:
      return <CircleDot size={15} />;
  }
}

export default function OverviewPage() {
  const recentTasks = [...assignedTasks]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime(),
    )
    .slice(0, 4);

  const recentActivities = [...activities]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime(),
    )
    .slice(0, 5);

  const recentRuns = [...runs]
    .sort(
      (a, b) =>
        new Date(b.startTime).getTime() -
        new Date(a.startTime).getTime(),
    )
    .slice(0, 4);

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-8">
      {/* Welcome header */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-violet-300">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
            Engineering command center
          </div>

          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Workspace overview
          </h2>

          <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
            Monitor your agents, track engineering work, and review the
            latest execution activity.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-lg border border-border bg-card px-3 py-2 text-xs text-muted-foreground sm:self-auto">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Demo workspace
        </div>
      </section>

      {/* KPI cards */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">
            Workspace metrics
          </h3>
          <span className="text-xs text-muted-foreground">
            Current overview
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statCards.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-violet-400/30"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">
                    {stat.label}
                  </p>
                  <div className={`rounded-lg bg-muted p-2 ${stat.color}`}>
                    <Icon size={18} />
                  </div>
                </div>

                <div className="mt-5 flex items-end justify-between">
                  <span className="text-3xl font-semibold tracking-tight text-foreground">
                    {stat.value}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {stat.detail}
                  </span>
                </div>

                <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-muted">
                  <div
                    className={`h-full rounded-full ${stat.bar}`}
                    style={{ width: `${stat.percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Main dashboard columns */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1.35fr_0.85fr]">
        {/* Recent tasks */}
        <div className="min-w-0 rounded-xl border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Assigned tasks
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                Latest engineering work across your agents
              </p>
            </div>

            <Link
              href="/projects"
              className="flex items-center gap-1 text-xs font-medium text-violet-300 transition-colors hover:text-violet-200"
            >
              View all <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="divide-y divide-border">
            {recentTasks.map((task) => (
              <div
                key={task.id}
                className="flex flex-col gap-3 px-5 py-4 transition-colors hover:bg-muted/30 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <div className="mt-0.5 rounded-lg border border-border bg-muted p-2 text-muted-foreground">
                    <GitBranch size={16} />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground">
                      {task.title}
                    </p>
                    <p className="mt-1 truncate text-xs text-muted-foreground">
                      {getAgentName(task.agentId)}
                      <span className="mx-1.5">·</span>
                      {getProjectName(task.projectId)}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2 pl-11 sm:pl-0">
                  <span
                    className={`rounded-md border px-2 py-1 text-[10px] font-medium uppercase tracking-wide ${getStatusStyles(task.status)}`}
                  >
                    {task.status.replace('_', ' ')}
                  </span>

                  <span className="text-[11px] capitalize text-muted-foreground">
                    {task.priority}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-border px-5 py-3">
            <Link
              href="/projects"
              className="text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              Explore project assignments →
            </Link>
          </div>
        </div>

        {/* Agent status */}
        <div className="min-w-0 rounded-xl border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Agent status
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                Your workspace agents
              </p>
            </div>

            <Link
              href="/agent"
              className="flex items-center gap-1 text-xs font-medium text-violet-300 transition-colors hover:text-violet-200"
            >
              View all <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="divide-y divide-border">
            {agents.slice(0, 5).map((agent) => (
              <div
                key={agent.id}
                className="flex items-center justify-between gap-3 px-5 py-3.5"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-muted text-muted-foreground">
                    <Bot size={17} />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground">
                      {agent.name}
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                      {agent.id}
                    </p>
                  </div>
                </div>

                <span
                  className={`shrink-0 rounded-md border px-2 py-1 text-[10px] font-medium capitalize ${getStatusStyles(agent.status)}`}
                >
                  {agent.status}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-border px-5 py-3">
            <p className="text-xs text-muted-foreground">
              {overviewStats.activeAgents} of {overviewStats.totalAgents}{' '}
              agents are active
            </p>
          </div>
        </div>
      </section>

      {/* Bottom dashboard columns */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Recent runs */}
        <div className="min-w-0 rounded-xl border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Recent runs
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                Latest recorded executions
              </p>
            </div>

            <Link
              href="/runs"
              className="flex items-center gap-1 text-xs font-medium text-violet-300 transition-colors hover:text-violet-200"
            >
              View all <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="divide-y divide-border">
            {recentRuns.map((run) => (
              <div
                key={run.id}
                className="flex items-center justify-between gap-3 px-5 py-4"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="rounded-lg border border-border bg-muted p-2 text-muted-foreground">
                    {run.status === 'completed' ? (
                      <CheckCircle2 size={16} />
                    ) : run.status === 'failed' ? (
                      <XCircle size={16} />
                    ) : (
                      <Play size={16} />
                    )}
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground">
                      {run.name}
                    </p>
                    <p className="mt-1 truncate text-xs text-muted-foreground">
                      {getProjectName(run.projectId)}
                      <span className="mx-1.5">·</span>
                      {formatDate(run.startTime)}
                    </p>
                  </div>
                </div>

                <span
                  className={`shrink-0 rounded-md border px-2 py-1 text-[10px] font-medium capitalize ${getStatusStyles(run.status)}`}
                >
                  {run.status}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-border px-5 py-3">
            <Link
              href="/runs"
              className="text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              Inspect execution history →
            </Link>
          </div>
        </div>

        {/* Activity feed */}
        <div className="min-w-0 rounded-xl border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Activity feed
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                Recent workspace events
              </p>
            </div>

            <div className="rounded-lg bg-muted p-2 text-muted-foreground">
              <Activity size={16} />
            </div>
          </div>

          <div className="px-5">
            {recentActivities.map((activity, index) => (
              <div
                key={activity.id}
                className="relative flex gap-3 py-4"
              >
                {index !== recentActivities.length - 1 && (
                  <div className="absolute bottom-0 left-[13px] top-10 w-px bg-border" />
                )}

                <div className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border bg-muted text-violet-300">
                  {getActivityIcon(activity.type)}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm leading-5 text-foreground">
                    {activity.message}
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
                    <span>{getAgentName(activity.actorId)}</span>
                    <span>·</span>
                    <span>{formatDate(activity.createdAt)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom workflow banner */}
      <section className="overflow-hidden rounded-xl border border-violet-400/20 bg-gradient-to-r from-violet-500/10 via-card to-cyan-400/5 p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4">
            <div className="rounded-xl border border-violet-400/20 bg-violet-400/10 p-3 text-violet-300">
              <Zap size={21} />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Your engineering workflow
              </h3>
              <p className="mt-1 max-w-lg text-xs leading-5 text-muted-foreground">
                A unified view of the software engineering lifecycle, from
                initial planning through verification and delivery.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-[10px] font-medium uppercase tracking-wide">
            {['Think', 'Design', 'Delegate', 'Build', 'Verify', 'Ship', 'Learn'].map(
              (step, index) => (
                <div key={step} className="flex items-center gap-2">
                  <span className="rounded-md border border-border bg-background/70 px-2.5 py-1.5 text-muted-foreground">
                    {step}
                  </span>
                  {index < 6 && (
                    <span className="text-muted-foreground">→</span>
                  )}
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 text-[11px] text-muted-foreground">
        <span>DevPilot AI · Engineering Workspace</span>
        <span className="flex items-center gap-1.5">
          <Clock3 size={12} />
          Static demonstration data
        </span>
      </div>
    </div>
  );
}
