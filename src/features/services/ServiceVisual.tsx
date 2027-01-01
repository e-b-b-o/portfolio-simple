'use client';

import * as React from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { Check, Code2, Cpu, Database, Layers, Sparkles, Terminal } from 'lucide-react';
import type { ServiceOffering } from '@/types/portfolio';
import { IMAGE_HOVER_EASE } from '@/lib/motion';
import { cn } from '@/lib/utils';

const STEP_TRANSITION = {
  duration: 0.22,
  ease: IMAGE_HOVER_EASE,
};

const WORKSPACE_STEPS = [
  { id: 'plan', num: '01', label: 'Spec' },
  { id: 'build', num: '02', label: 'Code' },
  { id: 'verify', num: '03', label: 'Check' },
  { id: 'ship', num: '04', label: 'Result' },
] as const;

const PROJECT_REEL = [
  {
    id: 'lernivox',
    label: 'Lernivox',
    image: '/images/projects/lernivox.webp',
    alt: 'Lernivox document-first AI workspace preview',
    stack: 'Next.js 15 · NestJS · pgvector',
  },
  {
    id: 'wedonate',
    label: 'WeDonate',
    image: '/images/projects/wedonate.webp',
    alt: 'WeDonate community donation platform preview',
    stack: 'React 19 · Express · PostgreSQL',
  },
  {
    id: 'gelana-pos',
    label: 'Gelana POS',
    image: '/images/projects/gelana.webp',
    alt: 'Gelana multi-branch inventory and POS interface',
    stack: 'Next.js · Express 5 · Prisma',
  },
  {
    id: 'gelana-shop',
    label: 'Stationary',
    image: '/images/projects/gelana-stationary.webp',
    alt: 'Gelana stationery store and repair booking preview',
    stack: 'React · NestJS · PostgreSQL',
  },
] as const;

const FULLSTACK_CODE = [
  'export async function Page() {',
  '  const user = await getUser();',
  '  const rows = await getStock();',
  '  return <Grid rows={rows} />;',
  '}',
] as const;

const API_ROUTES = [
  {
    id: 'checkout',
    tab: 'Checkout',
    method: 'POST',
    path: '/api/pos/checkout',
    contract: 'items: [{ sku, qty }] -> BranchStock @unique(branchId, sku)',
    code: [
      'await db.$transaction(async (tx) => {',
      '  await tx.lockStock(branchId);',
      '  await tx.decrement(items);',
      '  return tx.createSale(total);',
      '});',
    ],
    checks: ['JWT session valid', 'Zod payload validated', 'Row lock committed'],
    response: '{ ok: true, receiptId: "sale_204", stockUpdated: true }',
  },
  {
    id: 'donate',
    tab: 'Donations',
    method: 'POST',
    path: '/api/donations/verify',
    contract: 'txRef: string -> CampaignTarget & ChapaWebhook',
    code: [
      'verifyWebhook(req.headers);',
      'await db.$transaction(async (tx) => {',
      '  await tx.settleDonation(ref);',
      '  await tx.addRaised(amount);',
      '});',
    ],
    checks: ['Chapa signature valid', 'Campaign active check', 'Ledger entry persisted'],
    response: '{ ok: true, status: "settled", campaignUpdated: true }',
  },
  {
    id: 'booking',
    tab: 'Repairs',
    method: 'POST',
    path: '/api/repairs/book',
    contract: 'device, issue, photoUrl -> RepairTicket',
    code: [
      'const dto = bookDto.parse(body);',
      'const row = await db.create({',
      '  ...dto, userId: session.id,',
      '});',
      'return res.status(201).json(row);',
    ],
    checks: ['Customer JWT scoped', 'Schema validated', 'Ticket queued safely'],
    response: '{ ok: true, ticketId: "rep_089", state: "QUEUED" }',
  },
] as const;

/**
 * Viewport-aware step sequencer that advances moderately smoothly (~1.6s per step),
 * pauses on pointer hover or manual selection, and honors reduced-motion.
 */
function useWorkspaceCycle(length: number, intervalMs = 1600) {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.22 });
  const prefersReduced = useReducedMotion();
  const [step, setStep] = React.useState(0);
  const [paused, setPaused] = React.useState(false);

  React.useEffect(() => {
    if (!inView || paused || prefersReduced) return;
    const timer = window.setInterval(() => {
      setStep((prev) => (prev + 1) % length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [inView, paused, prefersReduced, length, intervalMs]);

  return {
    ref,
    step,
    selectStep: (idx: number) => {
      setStep(idx);
      setPaused(true);
    },
    prefersReduced: Boolean(prefersReduced),
    pauseProps: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
    },
  };
}

function StepTabs({
  active,
  onSelect,
  labels,
}: {
  active: number;
  onSelect: (idx: number) => void;
  labels: readonly { id: string; num: string; label: string }[];
}) {
  return (
    <div
      className="grid grid-cols-4 gap-1 w-full sm:w-auto sm:flex sm:items-center"
      role="tablist"
      aria-label="Workflow build stages"
    >
      {labels.map((item, idx) => {
        const selected = idx === active;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onSelect(idx)}
            className={cn(
              'font-mono text-[10px] sm:text-[11px] font-medium px-2 py-1 rounded-[6px] transition-colors flex items-center justify-center gap-1 whitespace-nowrap',
              selected
                ? 'bg-[#18181b] text-white'
                : 'bg-white text-[#52525b] border border-[#e4e4e7] hover:text-[#18181b]'
            )}
          >
            <span className={selected ? 'text-[#96c7ff]' : 'text-[#71717a]'}>{item.num}</span>
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}

function CodeLinesBlock({
  filename,
  lines,
  prefersReduced,
}: {
  filename: string;
  lines: readonly string[];
  prefersReduced: boolean;
}) {
  return (
    <div className="bg-[#18181b] text-zinc-100 rounded-[10px] p-3.5 sm:p-4 font-mono text-[10.5px] min-[390px]:text-[11px] sm:text-[12px] leading-[1.65] overflow-hidden">
      <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-2 text-[10px] text-zinc-400">
        <span className="inline-flex items-center gap-1.5 text-zinc-200 truncate">
          <Code2 className="w-3.5 h-3.5 text-[#96c7ff] shrink-0" aria-hidden="true" />
          {filename}
        </span>
        <span className="text-[#96c7ff]">ts</span>
      </div>
      <div className="flex flex-col gap-0.5 overflow-x-hidden">
        {lines.map((line, idx) => (
          <motion.div
            key={line}
            initial={prefersReduced ? false : { opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.18,
              delay: prefersReduced ? 0 : idx * 0.055,
              ease: IMAGE_HOVER_EASE,
            }}
            className="flex items-center gap-2.5 whitespace-pre overflow-hidden"
          >
            <span className="text-zinc-500 select-none text-[10px] w-3 shrink-0">{idx + 1}</span>
            <span className="text-zinc-200 truncate">{line}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function FullstackWorkspacePanel() {
  const { ref, step, selectStep, prefersReduced, pauseProps } = useWorkspaceCycle(4, 1750);
  const [reelIdx, setReelIdx] = React.useState(0);
  const preview = PROJECT_REEL[reelIdx];

  return (
    <div
      ref={ref}
      {...pauseProps}
      data-service-visual="fullstack"
      className="relative w-full h-full sm:min-h-[340px] bg-[#f4f4f5] rounded-[12px] border border-[#e4e4e7] p-3.5 sm:p-5 flex flex-col justify-between gap-3.5 overflow-hidden"
    >
      {/* Top Interactive Build Stage Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#e4e4e7] pb-2.5">
        <StepTabs active={step} onSelect={selectStep} labels={WORKSPACE_STEPS} />
        <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.04em] text-[#52525b]">
          Full-Stack Build
        </span>
      </div>

      {/* Stage Viewport */}
      <div className="relative flex-1 flex flex-col justify-center min-h-[210px] sm:min-h-[235px]">
        <AnimatePresence mode="wait" initial={false}>
          {step === 0 ? (
            <motion.div
              key="fs-plan"
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
              transition={STEP_TRANSITION}
              className="bg-white rounded-[10px] border border-[#e4e4e7] p-3.5 sm:p-4 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.04em] text-[#18181b]">
                  <Layers className="w-3.5 h-3.5 text-[#2563eb]" aria-hidden="true" />
                  Architecture Scope
                </span>
                <span className="font-mono text-[10px] text-[#52525b]">3 layers mapped</span>
              </div>
              <div className="divide-y divide-[#e4e4e7] border-t border-[#e4e4e7] font-mono text-[11px]">
                {[
                  ['UI Routes', 'App Router + responsive components'],
                  ['API & Auth', 'Role guards + server validation'],
                  ['PostgreSQL', 'Indexed schema + Prisma queries'],
                ].map(([layer, note]) => (
                  <div key={layer} className="py-2 flex items-center justify-between gap-2">
                    <span className="font-semibold text-[#18181b] shrink-0">{layer}</span>
                    <span className="text-[#52525b] truncate text-right">{note}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : null}

          {step === 1 ? (
            <motion.div
              key="fs-code"
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
              transition={STEP_TRANSITION}
              className="flex flex-col gap-2.5"
            >
              <CodeLinesBlock
                filename="src/app/workspace/page.tsx"
                lines={FULLSTACK_CODE}
                prefersReduced={prefersReduced}
              />
              <div className="bg-white rounded-[8px] border border-[#e4e4e7] px-3 py-2 flex items-center justify-between text-[11px] font-mono text-[#52525b]">
                <span>Strict TypeScript boundary</span>
                <span className="text-[#2563eb]">Props verified</span>
              </div>
            </motion.div>
          ) : null}

          {step === 2 ? (
            <motion.div
              key="fs-check"
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
              transition={STEP_TRANSITION}
              className="bg-white rounded-[10px] border border-[#e4e4e7] p-3.5 sm:p-4 flex flex-col gap-2.5"
            >
              <div className="flex items-center gap-2 border-b border-[#e4e4e7] pb-2">
                <Terminal className="w-3.5 h-3.5 text-[#2563eb]" aria-hidden="true" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.04em] text-[#18181b]">
                  Build Verification
                </span>
              </div>
              {[
                ['tsc --noEmit', '0 type errors'],
                ['prisma validate', 'Schema in sync'],
                ['next build', 'App routes ready'],
              ].map(([cmd, status], idx) => (
                <motion.div
                  key={cmd}
                  initial={prefersReduced ? false : { opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.16, delay: idx * 0.06 }}
                  className="flex items-center justify-between bg-[#fafafa] border border-[#e4e4e7] rounded-[8px] px-3 py-2 font-mono text-[11px]"
                >
                  <span className="text-[#18181b] truncate">{cmd}</span>
                  <span className="inline-flex items-center gap-1 text-[#2563eb] shrink-0">
                    <Check className="w-3 h-3" aria-hidden="true" />
                    {status}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          ) : null}

          {step === 3 ? (
            <motion.div
              key="fs-result"
              initial={prefersReduced ? false : { opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0 }}
              transition={STEP_TRANSITION}
              className="flex flex-col gap-2.5"
            >
              <div className="relative w-full aspect-[1.68] rounded-[10px] overflow-hidden bg-white border border-[#e4e4e7]">
                <Image
                  src={preview.image}
                  alt={preview.alt}
                  fill
                  sizes="(max-width: 1023px) calc(100vw - 64px), 540px"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-3 pt-6 pb-2 flex items-center justify-between gap-2 text-white">
                  <span className="font-mono text-[10px] sm:text-[11px] truncate">
                    {preview.stack}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.04em] text-[#96c7ff] shrink-0">
                    Live UI
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                {PROJECT_REEL.map((proj, idx) => (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => setReelIdx(idx)}
                    className={cn(
                      'font-mono text-[10px] px-2 py-0.5 rounded-[5px] transition-colors',
                      idx === reelIdx
                        ? 'bg-[#18181b] text-white'
                        : 'bg-white text-[#52525b] border border-[#e4e4e7] hover:text-[#18181b]'
                    )}
                  >
                    {proj.label}
                  </button>
                ))}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}

const RAG_STEPS = [
  { id: 'ingest', num: '01', label: 'Ingest' },
  { id: 'query', num: '02', label: 'Vector' },
  { id: 'scope', num: '03', label: 'Ground' },
  { id: 'answer', num: '04', label: 'Cited' },
] as const;

const RAG_SQL_LINES = [
  'SELECT section, page, content',
  'FROM document_chunks',
  'WHERE role_scope = $1',
  'ORDER BY embedding <=> $2',
  'LIMIT 4;',
] as const;

function RagWorkspacePanel() {
  const { ref, step, selectStep, prefersReduced, pauseProps } = useWorkspaceCycle(4, 1650);

  return (
    <div
      ref={ref}
      {...pauseProps}
      data-service-visual="ai-rag"
      className="relative w-full h-full sm:min-h-[340px] bg-[#f4f4f5] rounded-[12px] border border-[#e4e4e7] p-3.5 sm:p-5 flex flex-col justify-between gap-3.5 overflow-hidden"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#e4e4e7] pb-2.5">
        <StepTabs active={step} onSelect={selectStep} labels={RAG_STEPS} />
        <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.04em] text-[#52525b]">
          RAG Pipeline
        </span>
      </div>

      <div className="relative flex-1 flex flex-col justify-center min-h-[210px] sm:min-h-[235px]">
        <AnimatePresence mode="wait" initial={false}>
          {step === 0 ? (
            <motion.div
              key="rag-ingest"
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
              transition={STEP_TRANSITION}
              className="bg-white rounded-[10px] border border-[#e4e4e7] p-3.5 sm:p-4 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.04em] text-[#18181b]">
                  <Cpu className="w-3.5 h-3.5 text-[#2563eb]" aria-hidden="true" />
                  BullMQ Ingestion Job
                </span>
                <span className="font-mono text-[10px] text-[#2563eb]">Async worker</span>
              </div>
              <div className="divide-y divide-[#e4e4e7] border-t border-[#e4e4e7] font-mono text-[11px]">
                {[
                  ['01 Extract', 'Parse uploaded PDF & preserve pages'],
                  ['02 Chunk', 'Split 512-token overlapping passages'],
                  ['03 Embed', 'Store vectors cleanly in PostgreSQL'],
                ].map(([title, desc]) => (
                  <div key={title} className="py-2 flex items-center justify-between gap-2">
                    <span className="font-semibold text-[#18181b] shrink-0">{title}</span>
                    <span className="text-[#52525b] truncate text-right">{desc}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : null}

          {step === 1 ? (
            <motion.div
              key="rag-query"
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
              transition={STEP_TRANSITION}
              className="flex flex-col gap-2.5"
            >
              <CodeLinesBlock
                filename="retrieval/pgvector.sql"
                lines={RAG_SQL_LINES}
                prefersReduced={prefersReduced}
              />
              <div className="bg-white rounded-[8px] border border-[#e4e4e7] px-3 py-2 flex items-center justify-between text-[11px] font-mono text-[#52525b]">
                <span>Role filter applied before top-K lookup</span>
                <span className="text-[#2563eb]">pgvector</span>
              </div>
            </motion.div>
          ) : null}

          {step === 2 ? (
            <motion.div
              key="rag-scope"
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
              transition={STEP_TRANSITION}
              className="bg-white rounded-[10px] border border-[#e4e4e7] p-3.5 sm:p-4 flex flex-col gap-2.5"
            >
              <div className="flex items-center justify-between border-b border-[#e4e4e7] pb-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.04em] text-[#18181b]">
                  Source Grounding Guard
                </span>
                <span className="font-mono text-[10px] text-[#52525b]">Prompt isolated</span>
              </div>
              {[
                ['Retrieved Chunks', '3 matched passages'],
                ['Role Permission', 'Scoped to session access'],
                ['Grounding Rule', 'Citation IDs verified'],
              ].map(([k, v], idx) => (
                <motion.div
                  key={k}
                  initial={prefersReduced ? false : { opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.16, delay: idx * 0.06 }}
                  className="flex items-center justify-between bg-[#fafafa] border border-[#e4e4e7] rounded-[8px] px-3 py-2 font-mono text-[11px]"
                >
                  <span className="text-[#52525b] truncate">{k}</span>
                  <span className="text-[#18181b] font-medium shrink-0">{v}</span>
                </motion.div>
              ))}
            </motion.div>
          ) : null}

          {step === 3 ? (
            <motion.div
              key="rag-answer"
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0 }}
              transition={STEP_TRANSITION}
              className="bg-white rounded-[10px] border border-[#e4e4e7] p-3.5 sm:p-4 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.04em] text-[#18181b]">
                  <Sparkles className="w-3.5 h-3.5 text-[#2563eb]" aria-hidden="true" />
                  Grounded Output
                </span>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#f4f4f5] border border-[#e4e4e7] text-[#52525b]">
                  Gemini API
                </span>
              </div>
              <div className="rounded-[8px] bg-[#fafafa] border border-[#e4e4e7] p-3 flex flex-col gap-2">
                <p className="font-mono text-[11px] text-[#52525b]">
                  &ldquo;How are support requests verified for residents?&rdquo;
                </p>
                <p className="font-sans text-[13px] leading-[1.55] text-[#18181b]">
                  Local administrators review supporting documents per district scope before
                  publishing active requests for donors.
                </p>
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#18181b] text-white">
                    [Manual · Ch. 3]
                  </span>
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-white border border-[#e4e4e7] text-[#52525b]">
                    [Policy · p. 12]
                  </span>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}

const API_STEPS = [
  { id: 'schema', num: '01', label: 'Schema' },
  { id: 'logic', num: '02', label: 'Tx' },
  { id: 'guard', num: '03', label: 'Verify' },
  { id: 'result', num: '04', label: '200 OK' },
] as const;

function ApiWorkspacePanel() {
  const { ref, step, selectStep, prefersReduced, pauseProps } = useWorkspaceCycle(4, 1650);
  const [routeIdx, setRouteIdx] = React.useState(0);
  const flow = API_ROUTES[routeIdx];

  return (
    <div
      ref={ref}
      {...pauseProps}
      data-service-visual="api-db"
      className="relative w-full h-full sm:min-h-[340px] bg-[#f4f4f5] rounded-[12px] border border-[#e4e4e7] p-3.5 sm:p-5 flex flex-col justify-between gap-3.5 overflow-hidden"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#e4e4e7] pb-2.5">
        <StepTabs active={step} onSelect={selectStep} labels={API_STEPS} />
        <div className="flex items-center gap-1" role="group" aria-label="Backend endpoint preview switcher">
          {API_ROUTES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setRouteIdx(idx)}
              className={cn(
                'font-mono text-[10px] px-2 py-0.5 rounded-[5px] transition-colors',
                idx === routeIdx
                  ? 'bg-white text-[#18181b] border border-[#18181b]/40 font-semibold'
                  : 'text-[#52525b] hover:text-[#18181b]'
              )}
            >
              {item.tab}
            </button>
          ))}
        </div>
      </div>

      <div className="relative flex-1 flex flex-col justify-center min-h-[210px] sm:min-h-[235px]">
        <AnimatePresence mode="wait" initial={false}>
          {step === 0 ? (
            <motion.div
              key={`api-schema-${flow.id}`}
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
              transition={STEP_TRANSITION}
              className="bg-white rounded-[10px] border border-[#e4e4e7] p-3.5 sm:p-4 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.04em] text-[#18181b]">
                  <Database className="w-3.5 h-3.5 text-[#2563eb]" aria-hidden="true" />
                  Route &amp; Schema Contract
                </span>
                <span className="font-mono text-[10px] text-[#2563eb]">{flow.method}</span>
              </div>
              <div className="rounded-[8px] bg-[#fafafa] border border-[#e4e4e7] p-3 font-mono text-[11px] flex flex-col gap-1.5">
                <span className="text-[#18181b] font-semibold">{flow.path}</span>
                <span className="text-[#52525b] leading-[1.5]">{flow.contract}</span>
              </div>
            </motion.div>
          ) : null}

          {step === 1 ? (
            <motion.div
              key={`api-code-${flow.id}`}
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
              transition={STEP_TRANSITION}
            >
              <CodeLinesBlock
                filename={`services${flow.path}.ts`}
                lines={flow.code}
                prefersReduced={prefersReduced}
              />
            </motion.div>
          ) : null}

          {step === 2 ? (
            <motion.div
              key={`api-guard-${flow.id}`}
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
              transition={STEP_TRANSITION}
              className="bg-white rounded-[10px] border border-[#e4e4e7] p-3.5 sm:p-4 flex flex-col gap-2"
            >
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.04em] text-[#18181b] border-b border-[#e4e4e7] pb-2">
                Execution Trace
              </span>
              {flow.checks.map((chk, idx) => (
                <motion.div
                  key={chk}
                  initial={prefersReduced ? false : { opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.16, delay: idx * 0.06 }}
                  className="flex items-center justify-between bg-[#fafafa] border border-[#e4e4e7] rounded-[8px] px-3 py-2 font-mono text-[11px]"
                >
                  <span className="text-[#18181b] truncate">{chk}</span>
                  <Check className="w-3.5 h-3.5 text-[#2563eb] shrink-0" aria-hidden="true" />
                </motion.div>
              ))}
            </motion.div>
          ) : null}

          {step === 3 ? (
            <motion.div
              key={`api-ok-${flow.id}`}
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0 }}
              transition={STEP_TRANSITION}
              className="bg-[#18181b] text-zinc-100 rounded-[10px] p-3.5 sm:p-4 font-mono text-[11px] sm:text-[12px] flex flex-col gap-2.5"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="text-white truncate">{flow.path}</span>
                <span className="text-[#96c7ff] shrink-0">HTTP 200 OK</span>
              </div>
              <p className="text-zinc-200 leading-[1.6] break-all">{flow.response}</p>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}

/**
 * Interactive developer workflow showcases paired with each Services offering.
 */
export function ServiceVisual({ type }: { type: ServiceOffering['visualType'] }) {
  if (type === 'fullstack') return <FullstackWorkspacePanel />;
  if (type === 'ai-rag') return <RagWorkspacePanel />;
  return <ApiWorkspacePanel />;
}
