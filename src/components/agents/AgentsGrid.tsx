'use client';

import { Robot } from '@phosphor-icons/react/dist/ssr';
import { publicLabel } from '@/lib/lineage-labels';
import Link from 'next/link';
import { AgentCardActions } from '@/components/agents/AgentCardActions';
import { PipelineChip, type PipelineChipData } from '@/components/pipelines/PipelineChip';
import { Badge } from '@/components/ui/badge';
import { initials } from '@/lib/workspace-grid';

export interface AgentCardModel {
  id: string;
  name: string;
  role: string;
  description: string;
  systemPrompt?: string;
  model?: string;
  planes: string[];
  planeLabels: string[];
  tools: string[];
  grounded: boolean;
  trigger: string;
  custom?: boolean;
  enabled?: boolean;
  pipelineId?: string | null;
  pipeline?: PipelineChipData;
}

function AgentCard({ a }: Readonly<{ a: AgentCardModel }>) {
  const disabled = a.custom && a.enabled === false;
  return (
    <div
      className={
        'group flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md' +
        (disabled ? ' opacity-60' : '')
      }
    >
      <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
        <span
          className="flex size-7 shrink-0 items-center justify-center rounded bg-primary/10 font-mono text-[11px] font-medium text-primary"
          aria-hidden
        >
          {a.custom ? initials(a.name) : <Robot className="size-4" />}
        </span>
        <Link
          href={`/solutions/agents/${a.id}`}
          className="min-w-0 flex-1 truncate hover:text-primary"
        >
          <span className="truncate font-mono text-sm font-medium">{a.name}</span>
        </Link>
        {disabled ? (
          <Badge variant="outline" className="shrink-0 text-[10px] text-muted-foreground">
            disabled
          </Badge>
        ) : a.custom ? (
          <Badge variant="secondary" className="shrink-0 bg-primary/10 text-[10px] text-primary">
            yours
          </Badge>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        {/* flex-wrap: this row was a single non-wrapping line, so on cards with a longer role or trigger
            the pipeline chip ran off the card edge and read as "No pi…". */}
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge variant="secondary" className="text-[10px]">
            {a.role}
          </Badge>
          <Badge variant="outline" className="text-[10px]">
            {a.trigger}
          </Badge>
          {a.grounded ? (
            <Badge variant="secondary" className="bg-primary/10 text-[10px] text-primary">
              grounded
            </Badge>
          ) : null}
          <PipelineChip pipeline={a.pipeline} size="xs" />
        </div>
        <p className="line-clamp-3 min-h-[3rem] text-xs leading-relaxed text-muted-foreground">
          {a.description || a.systemPrompt || 'No description.'}
        </p>
        {a.tools.length ? (
          <div className="flex flex-wrap gap-1">
            {a.tools.map((t) => (
              <Badge key={t} variant="outline" className="text-[10px]">
                {t}
              </Badge>
            ))}
          </div>
        ) : null}
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-border pt-2.5">
          <div className="flex min-w-0 flex-wrap items-center gap-1">
            <span className="font-mono text-[10px] uppercase tracking-wide text-muted-foreground/70">
              Needs
            </span>
            {a.planeLabels.length ? (
              a.planeLabels.map((p) => (
                <Badge
                  key={p}
                  variant="secondary"
                  className="bg-primary/10 text-[10px] text-primary"
                >
                  {/* planeLabels come from internal plane ids and included "brain", our codename for the
                      knowledge plane — shown as a requirement chip on four of five agent cards. */}
                  {publicLabel(p)}
                </Badge>
              ))
            ) : (
              <span className="text-xs text-muted-foreground">—</span>
            )}
          </div>
          <AgentCardActions agentId={a.id} />
        </div>
      </div>
    </div>
  );
}

// Built-in runtime agents are reusable platform capabilities. User-authored agents are AppSpecs
// and render through AppsList instead, so there is one editor and one lifecycle owner.
export function AgentsGrid({ agents }: Readonly<{ agents: AgentCardModel[] }>) {
  return (
    <div className="og-rail grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {agents.map((a) => (
        <AgentCard key={a.id} a={a} />
      ))}
    </div>
  );
}
