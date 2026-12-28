
import {
  Activity,
  Bot,
  Cpu,
  Database,
  Info,
  LockKeyhole,
  Monitor,
  ShieldCheck,
  Workflow,
} from 'lucide-react';

const sections = [
  {
    title: 'Workspace',
    description: 'General information about this DevPilot workspace.',
    icon: Monitor,
    items: [
      { label: 'Workspace name', value: 'DevPilot Engineering' },
      { label: 'Workspace role', value: 'Administrator' },
      { label: 'Environment', value: 'Development' },
      { label: 'Workspace ID', value: 'workspace-demo-001' },
    ],
  },
  {
    title: 'AI Agents',
    description: 'Overview of the agent configuration in this demo.',
    icon: Bot,
    items: [
      { label: 'Agent orchestration', value: 'Demo mode' },
      { label: 'Execution engine', value: 'Not connected' },
      { label: 'Human approval', value: 'Required for proposals' },
      { label: 'Agent persistence', value: 'Mock data only' },
    ],
  },
  {
    title: 'Infrastructure',
    description: 'Development infrastructure information.',
    icon: Database,
    items: [
      { label: 'Database connection', value: 'Not configured' },
      { label: 'API connection', value: 'Not configured' },
      { label: 'Deployment environment', value: 'Local development' },
      { label: 'Monitoring', value: 'Demo interface only' },
    ],
  },
];

const capabilities = [
  {
    title: 'Workflow visibility',
    description: 'View the THINK → DESIGN → DELEGATE → BUILD → VERIFY → SHIP → LEARN workflow.',
    icon: Workflow,
  },
  {
    title: 'Execution monitoring',
    description: 'Inspect sample runs, statuses, and execution history.',
    icon: Activity,
  },
  {
    title: 'Human oversight',
    description: 'Review mock proposals before accepting or rejecting them.',
    icon: ShieldCheck,
  },
  {
    title: 'Development environment',
    description: 'Explore the interface using local demonstration data.',
    icon: Cpu,
  },
];

function SectionCard({
  section,
}: {
  section: (typeof sections)[number];
}) {
  const Icon = section.icon;

  return (
    <section className="rounded-xl border border-white/[0.08] bg-[#202024]">
      <div className="flex items-center gap-3 border-b border-white/[0.07] p-5">
        <div className="rounded-lg bg-violet-400/10 p-2 text-violet-300">
          <Icon size={19} />
        </div>
        <div>
          <h2 className="text-sm font-semibold text-white">
            {section.title}
          </h2>
          <p className="mt-1 text-xs text-zinc-500">
            {section.description}
          </p>
        </div>
      </div>

      <div className="divide-y divide-white/[0.06] px-5">
        {section.items.map((item) => (
          <div
            key={item.label}
            className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <span className="text-sm text-zinc-400">
              {item.label}
            </span>
            <span className="text-sm font-medium text-zinc-200 sm:text-right">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function SettingsPage() {
  return (
    <main className="space-y-7 pb-10">
      <header>
        <div className="mb-2 flex items-center gap-2 text-sm text-violet-400">
          <LockKeyhole size={16} />
          Workspace configuration
        </div>
        <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Settings
        </h1>
        <p className="mt-2 text-sm text-zinc-400">
          Workspace information, AI configuration, and environment overview.
        </p>
      </header>

      <div className="flex items-start gap-3 rounded-xl border border-blue-400/15 bg-blue-400/[0.05] p-4">
        <Info size={18} className="mt-0.5 shrink-0 text-blue-300" />
        <div>
          <p className="text-sm font-medium text-blue-200">
            Demonstration environment
          </p>
          <p className="mt-1 text-xs leading-5 text-zinc-400">
            These settings display sample configuration information. No
            connected services, credentials, or persistent configuration
            changes are available in this demo.
          </p>
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        {sections.map((section) => (
          <SectionCard key={section.title} section={section} />
        ))}
      </div>

      <section className="space-y-4">
        <div>
          <h2 className="text-base font-semibold text-white">
            Platform capabilities
          </h2>
          <p className="mt-1 text-sm text-zinc-500">
            Current functionality available in the demonstration interface.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {capabilities.map((capability) => {
            const Icon = capability.icon;

            return (
              <div
                key={capability.title}
                className="flex gap-3 rounded-xl border border-white/[0.08] bg-[#202024] p-4"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-400/10 text-violet-300">
                  <Icon size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-zinc-200">
                    {capability.title}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-zinc-500">
                    {capability.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <footer className="rounded-xl border border-white/[0.08] bg-[#202024] p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-white">
              DevPilot AI Workspace
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              Engineering command center · Demo version 0.1.0
            </p>
          </div>
          <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-400">
            Demo active
          </span>
        </div>
      </footer>
    </main>
  );
}
