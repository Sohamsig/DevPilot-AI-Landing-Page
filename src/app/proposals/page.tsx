
'use client';

import { useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Clock3,
  FileText,
  FolderKanban,
  Search,
  ShieldCheck,
  X,
  XCircle,
} from 'lucide-react';

import { proposals, agents, projects } from '@/lib/mockData';
import type { Proposal } from '@/lib/types';
import { Button } from '@/components/ui/button';

type Filter = 'all' | Proposal['status'];

export default function ProposalsPage() {
  const [items, setItems] = useState<Proposal[]>(proposals);
  const [filter, setFilter] = useState<Filter>('all');
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    id: string;
    status: 'approved' | 'rejected';
  } | null>(null);

  const counts = useMemo(
    () => ({
      total: items.length,
      pending: items.filter((p) => p.status === 'pending').length,
      approved: items.filter((p) => p.status === 'approved').length,
      rejected: items.filter((p) => p.status === 'rejected').length,
    }),
    [items],
  );

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    return items.filter((proposal) => {
      const agent = agents.find((a) => a.id === proposal.agentId)?.name ?? '';
      const project =
        projects.find((p) => p.id === proposal.projectId)?.name ?? '';

      const matchesFilter =
        filter === 'all' || proposal.status === filter;

      const matchesSearch =
        !query ||
        [
          proposal.title,
          proposal.content,
          agent,
          project,
        ].some((value) => value.toLowerCase().includes(query));

      return matchesFilter && matchesSearch;
    });
  }, [items, filter, search]);

  function confirmDecision() {
    if (!confirmation) return;

    setItems((current) =>
      current.map((proposal) =>
        proposal.id === confirmation.id
          ? { ...proposal, status: confirmation.status }
          : proposal,
      ),
    );

    setConfirmation(null);
  }

  const stats = [
    {
      label: 'Total proposals',
      value: counts.total,
      icon: FileText,
      color: 'text-violet-400',
    },
    {
      label: 'Pending review',
      value: counts.pending,
      icon: Clock3,
      color: 'text-amber-400',
    },
    {
      label: 'Approved',
      value: counts.approved,
      icon: CheckCircle2,
      color: 'text-emerald-400',
    },
    {
      label: 'Rejected',
      value: counts.rejected,
      icon: XCircle,
      color: 'text-rose-400',
    },
  ];

  const filters: { label: string; value: Filter }[] = [
    { label: 'All', value: 'all' },
    { label: 'Pending', value: 'pending' },
    { label: 'Approved', value: 'approved' },
    { label: 'Rejected', value: 'rejected' },
  ];

  return (
    <main className="space-y-7 pb-10">
      <section className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-violet-400">
            <ShieldCheck size={16} />
            Engineering decisions
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Proposals
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            Review and manage recommendations submitted by your agents.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-zinc-400">
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          Mock workspace · Local demo
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-xl border border-white/[0.08] bg-[#202024] p-4"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs text-zinc-400">{stat.label}</p>
                <Icon size={17} className={stat.color} />
              </div>
              <p className="mt-3 text-2xl font-semibold text-white">
                {stat.value}
              </p>
            </div>
          );
        })}
      </section>

      <section className="space-y-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search proposals, agents, projects..."
              aria-label="Search proposals"
              className="h-10 w-full rounded-lg border border-white/10 bg-[#202024] pl-9 pr-3 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-violet-400/60"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item.value}
                onClick={() => setFilter(item.value)}
                className={`rounded-lg px-3 py-2 text-xs transition ${
                  filter === item.value
                    ? 'bg-violet-500/15 text-violet-300 ring-1 ring-violet-400/30'
                    : 'border border-white/10 text-zinc-400 hover:bg-white/[0.05]'
                }`}
              >
                {item.label}
                <span className="ml-2 text-zinc-500">
                  {item.value === 'all'
                    ? counts.total
                    : counts[item.value]}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {filtered.map((proposal) => {
            const agent = agents.find(
              (item) => item.id === proposal.agentId,
            );
            const project = projects.find(
              (item) => item.id === proposal.projectId,
            );
            const isExpanded = expanded === proposal.id;

            const statusStyles = {
              pending:
                'bg-amber-400/10 text-amber-400 border-amber-400/20',
              approved:
                'bg-emerald-400/10 text-emerald-400 border-emerald-400/20',
              rejected:
                'bg-rose-400/10 text-rose-400 border-rose-400/20',
            };

            return (
              <article
                key={proposal.id}
                className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#202024] transition hover:border-white/[0.14]"
              >
                <div className="p-4 sm:p-5">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="mb-3 flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full border px-2.5 py-1 text-[11px] font-medium capitalize ${statusStyles[proposal.status]}`}
                        >
                          {proposal.status}
                        </span>
                        <span className="text-xs text-zinc-500">
                          Version {proposal.version}
                        </span>
                        <span className="text-xs text-zinc-600">
                          {new Date(proposal.createdAt).toLocaleDateString(
                            'en-IN',
                            {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                            },
                          )}
                        </span>
                      </div>

                      <h2 className="text-base font-semibold text-zinc-100">
                        {proposal.title}
                      </h2>

                      <p className="mt-2 text-sm leading-6 text-zinc-400">
                        {proposal.content}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-zinc-500">
                        <span className="flex items-center gap-1.5">
                          <ShieldCheck size={14} />
                          {agent?.name ?? 'Unknown agent'}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <FolderKanban size={14} />
                          {project?.name ?? 'Unknown project'}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() =>
                        setExpanded(isExpanded ? null : proposal.id)
                      }
                      aria-expanded={isExpanded}
                      aria-label={`${isExpanded ? 'Hide' : 'Show'} details for ${proposal.title}`}
                      className="shrink-0 rounded-lg border border-white/10 px-3 py-2 text-xs text-zinc-400 hover:bg-white/[0.05] hover:text-white"
                    >
                      {isExpanded ? 'Hide details' : 'View details'}
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="mt-5 rounded-lg border border-white/[0.07] bg-black/20 p-4">
                      <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                        Proposal details
                      </p>
                      <p className="mt-2 text-sm leading-6 text-zinc-300">
                        {proposal.content}
                      </p>
                      <div className="mt-4 grid gap-3 text-xs sm:grid-cols-2">
                        <div>
                          <p className="text-zinc-500">Proposal ID</p>
                          <p className="mt-1 font-mono text-zinc-300">
                            {proposal.id}
                          </p>
                        </div>
                        <div>
                          <p className="text-zinc-500">Assigned agent</p>
                          <p className="mt-1 text-zinc-300">
                            {agent?.name ?? 'Unknown agent'}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {proposal.status === 'pending' && (
                    <div className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.07] pt-4">
                      <Button
                        size="sm"
                        onClick={() =>
                          setConfirmation({
                            id: proposal.id,
                            status: 'approved',
                          })
                        }
                        className="bg-emerald-500 text-white hover:bg-emerald-600"
                      >
                        <Check size={14} className="mr-1.5" />
                        Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          setConfirmation({
                            id: proposal.id,
                            status: 'rejected',
                          })
                        }
                        className="border-rose-400/30 text-rose-400 hover:bg-rose-400/10"
                      >
                        <X size={14} className="mr-1.5" />
                        Reject
                      </Button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}

          {filtered.length === 0 && (
            <div className="rounded-xl border border-dashed border-white/10 py-14 text-center">
              <FileText size={28} className="mx-auto text-zinc-600" />
              <p className="mt-3 text-sm font-medium text-zinc-300">
                No proposals found
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                Try changing your search or status filter.
              </p>
            </div>
          )}
        </div>
      </section>

      {confirmation && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setConfirmation(null);
            }
          }}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="proposal-dialog-title"
            aria-describedby="proposal-dialog-description"
            className="w-full max-w-md rounded-xl border border-white/10 bg-[#202024] p-6 shadow-2xl"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-400/10 text-violet-300">
              {confirmation.status === 'approved' ? (
                <CheckCircle2 size={20} />
              ) : (
                <XCircle size={20} />
              )}
            </div>

            <h2
              id="proposal-dialog-title"
              className="mt-4 text-lg font-semibold text-white"
            >
              {confirmation.status === 'approved'
                ? 'Approve this proposal?'
                : 'Reject this proposal?'}
            </h2>

            <p
              id="proposal-dialog-description"
              className="mt-2 text-sm leading-6 text-zinc-400"
            >
              This will update the proposal status in the current demo session.
              No backend or persistent data will be changed.
            </p>

            <div className="mt-6 flex justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => setConfirmation(null)}
              >
                Cancel
              </Button>
              <Button
                onClick={confirmDecision}
                className={
                  confirmation.status === 'approved'
                    ? 'bg-emerald-500 text-white hover:bg-emerald-600'
                    : 'bg-rose-500 text-white hover:bg-rose-600'
                }
              >
                Confirm {confirmation.status}
              </Button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
