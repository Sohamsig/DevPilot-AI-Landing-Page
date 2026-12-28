
'use client';

import { useMemo, useState } from 'react';
import {
  Activity,
  Bot,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  CircleAlert,
  Clock3,
  Play,
  Search,
  Terminal,
  XCircle,
} from 'lucide-react';

import { agents, projects, runs } from '@/lib/mockData';
import type { Run } from '@/lib/types';

type RunFilter = 'all' | 'running' | 'completed' | 'failed';

const statusStyles: Record<Run['status'], string> = {
  running: 'border-cyan-400/20 bg-cyan-400/10 text-cyan-300',
  completed: 'border-emerald-400/20 bg-emerald-400/10 text-emerald-300',
  failed: 'border-rose-400/20 bg-rose-400/10 text-rose-300',
};

const statusIcons = {
  running: Play,
  completed: CheckCircle2,
  failed: XCircle,
};

function formatDate(value: string) {
  return new Date(value).toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'UTC',
    timeZoneName: 'short',
  });
}

function getDuration(run: Run) {
  if (!run.endTime) return 'In progress';

  const minutes = Math.max(
    0,
    Math.round(
      (new Date(run.endTime).getTime() -
        new Date(run.startTime).getTime()) /
        60000,
    ),
  );

  if (minutes < 60) return `${minutes}m`;

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  return remainingMinutes
    ? `${hours}h ${remainingMinutes}m`
    : `${hours}h`;
}

function SummaryCard({
  label,
  value,
  icon: Icon,
  detail,
}: {
  label: string;
  value: number;
  icon: React.ElementType;
  detail: string;
}) {
  return (
    <div className="rounded-xl border border-white/[0.07] bg-[#202024] p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-zinc-400">{label}</p>
        <Icon className="h-4 w-4 text-zinc-500" />
      </div>
      <p className="mt-3 text-3xl font-semibold text-zinc-100">{value}</p>
      <p className="mt-1 text-xs text-zinc-500">{detail}</p>
    </div>
  );
}

export default function RunsPage() {
  const [filter, setFilter] = useState<RunFilter>('all');
  const [search, setSearch] = useState('');
  const [expandedRun, setExpandedRun] = useState<string | null>(null);

  const filteredRuns = useMemo(() => {
    return runs.filter((run) => {
      const matchesFilter =
        filter === 'all' || run.status === filter;

      const project = projects.find(
        (item) => item.id === run.projectId,
      );

      const agent = agents.find(
        (item) => item.id === run.agentId,
      );

      const query = search.toLowerCase();

      const matchesSearch = [
        run.name,
        run.description ?? '',
        project?.name ?? '',
        agent?.name ?? '',
        run.id,
      ].some((value) => value.toLowerCase().includes(query));

      return matchesFilter && matchesSearch;
    });
  }, [filter, search]);

  const counts = {
    all: runs.length,
    running: runs.filter((run) => run.status === 'running').length,
    completed: runs.filter((run) => run.status === 'completed').length,
    failed: runs.filter((run) => run.status === 'failed').length,
  };

  const filters: { label: string; value: RunFilter }[] = [
    { label: 'All runs', value: 'all' },
    { label: 'Running', value: 'running' },
    { label: 'Completed', value: 'completed' },
    { label: 'Failed', value: 'failed' },
  ];

  return (
    <div className="space-y-7">
      <div>
        <div className="flex items-center gap-2 text-sm text-zinc-500">
          <Terminal className="h-4 w-4" />
          <span>Workspace</span>
          <span>/</span>
          <span className="text-zinc-300">Runs</span>
        </div>

        <div className="mt-3 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-zinc-100">
              Runs
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              Review execution history and run outcomes.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-white/[0.07] bg-[#202024] px-3 py-2 text-xs text-zinc-400">
            <Activity className="h-4 w-4 text-cyan-300" />
            Static demo data
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          label="Total runs"
          value={counts.all}
          icon={Terminal}
          detail="Recorded executions"
        />
        <SummaryCard
          label="Running"
          value={counts.running}
          icon={Play}
          detail="Currently marked active"
        />
        <SummaryCard
          label="Completed"
          value={counts.completed}
          icon={CheckCircle2}
          detail="Successful executions"
        />
        <SummaryCard
          label="Failed"
          value={counts.failed}
          icon={CircleAlert}
          detail="Executions requiring review"
        />
      </div>

      <div className="rounded-xl border border-white/[0.07] bg-[#202024]">
        <div className="flex flex-col gap-4 border-b border-white/[0.07] p-4">
          <div className="flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item.value}
                onClick={() => setFilter(item.value)}
                className={`rounded-lg px-3 py-2 text-xs font-medium transition ${
                  filter === item.value
                    ? 'bg-violet-400/15 text-violet-300'
                    : 'text-zinc-400 hover:bg-white/[0.05] hover:text-zinc-200'
                }`}
              >
                {item.label}
                <span className="ml-2 text-zinc-500">
                  {counts[item.value]}
                </span>
              </button>
            ))}
          </div>

          <div className="relative w-full sm:max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search runs, projects, agents..."
              className="w-full rounded-lg border border-white/[0.08] bg-[#18181B] py-2.5 pl-9 pr-3 text-sm text-zinc-200 outline-none placeholder:text-zinc-600 focus:border-violet-400/50"
            />
          </div>
        </div>

        <div className="divide-y divide-white/[0.06]">
          {filteredRuns.length === 0 ? (
            <div className="p-12 text-center">
              <Search className="mx-auto h-6 w-6 text-zinc-600" />
              <p className="mt-3 text-sm text-zinc-300">
                No runs found
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                Try another search or filter.
              </p>
            </div>
          ) : (
            filteredRuns.map((run) => {
              const project = projects.find(
                (item) => item.id === run.projectId,
              );

              const agent = agents.find(
                (item) => item.id === run.agentId,
              );

              const StatusIcon = statusIcons[run.status];
              const isExpanded = expandedRun === run.id;

              return (
                <div key={run.id}>
                  <button
                    onClick={() =>
                      setExpandedRun(isExpanded ? null : run.id)
                    }
                    aria-expanded={isExpanded}
                    className="flex w-full flex-col gap-3 p-4 text-left transition hover:bg-white/[0.02] sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <div className="mt-1 rounded-lg border border-white/[0.07] bg-[#18181B] p-2">
                        <Terminal className="h-4 w-4 text-zinc-400" />
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm font-medium text-zinc-200">
                            {run.name}
                          </h3>
                          <span
                            className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium capitalize ${statusStyles[run.status]}`}
                          >
                            <StatusIcon className="h-3 w-3" />
                            {run.status}
                          </span>
                        </div>

                        <p className="mt-1 text-xs text-zinc-500">
                          {run.id} · {project?.name ?? 'Unknown project'}
                        </p>

                        <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-zinc-500">
                          <span className="flex items-center gap-1">
                            <Bot className="h-3.5 w-3.5" />
                            {agent?.name ?? 'Unknown agent'}
                          </span>
                          <span className="flex items-center gap-1">
                            <CalendarDays className="h-3.5 w-3.5" />
                            {formatDate(run.startTime)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 pl-11 sm:pl-0">
                      <span className="flex items-center gap-1.5 text-xs text-zinc-400">
                        <Clock3 className="h-3.5 w-3.5" />
                        {getDuration(run)}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4 text-zinc-500" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-zinc-500" />
                      )}
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="mx-4 mb-4 rounded-lg border border-white/[0.07] bg-[#18181B] p-4 sm:ml-14">
                      <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                        Run details
                      </p>

                      <p className="mt-2 text-sm leading-6 text-zinc-300">
                        {run.description || 'No description available.'}
                      </p>

                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        <div>
                          <p className="text-xs text-zinc-500">
                            Started
                          </p>
                          <p className="mt-1 text-xs text-zinc-300">
                            {formatDate(run.startTime)}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-zinc-500">
                            Ended
                          </p>
                          <p className="mt-1 text-xs text-zinc-300">
                            {run.endTime
                              ? formatDate(run.endTime)
                              : 'Not finished'}
                          </p>
                        </div>
                      </div>

                      <p className="mt-4 border-t border-white/[0.06] pt-3 text-xs text-zinc-500">
                        Demo record only. This interface does not execute
                        or monitor live agent runs.
                      </p>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        <div className="border-t border-white/[0.07] px-4 py-3 text-xs text-zinc-500">
          Showing {filteredRuns.length} of {runs.length} runs
        </div>
      </div>
    </div>
  );
}
