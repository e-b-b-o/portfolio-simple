'use client';

import * as React from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { Check, Database, FileText, Search, Server, Sparkles } from 'lucide-react';
import type { ServiceOffering } from '@/types/portfolio';
import { IMAGE_HOVER_EASE } from '@/lib/motion';
import { cn } from '@/lib/utils';

const PROJECT_REEL = [
  {
    id: 'lernivox',
    label: 'Lernivox',
    image: '/images/projects/lernivox.webp',
    alt: 'Lernivox document-first AI workspace interface preview',
    stack: 'Next.js 15 · NestJS · pgvector · BullMQ',
    tag: 'AI Workspace',
  },
  {
    id: 'wedonate',
    label: 'WeDonate',
    image: '/images/projects/wedonate.webp',
    alt: 'WeDonate community donation platform preview',
    stack: 'React 19 · Express · Prisma · PostgreSQL',
    tag: 'Civic Platform',
  },
  {
    id: 'gelana-pos',
    label: 'Gelana POS',
    image: '/images/projects/gelana.webp',
    alt: 'Gelana multi-branch inventory and POS system preview',
    stack: 'Next.js · Express 5 · Prisma · PostgreSQL',
    tag: 'Multi-Branch POS',
  },
  {
    id: 'gelana-shop',
    label: 'Stationary',
    image: '/images/projects/gelana-stationary.webp',
    alt: 'Gelana e-commerce and device-repair portal preview',
    stack: 'React 19 · TypeScript · NestJS · PostgreSQL',
    tag: 'E-Commerce & Repair',
  },
] as const;

const RAG_STAGES = [
  {
    id: 'ingest',
    step: '1. Document Ingestion Queue',
    detail: 'BullMQ + Redis chunking & embeddings',
    badge: 'ASYNC',
    trace: 'Parse source chapters -> Split chunks -> Enqueue embedding job',
    icon: FileText,
  },
  {
    id: 'retrieve',
    step: '2. Semantic Vector Retrieval',
    detail: 'PostgreSQL pgvector similarity + role scoping',
    badge: 'INDEXED',
    trace: 'Filter by workspace role -> Cosine similarity lookup -> Return passages',
    icon: Search,
  },
  {
    id: 'generate',
    step: '3. Source-Grounded Generation',
    detail: 'Gemini completion verified against retrieved passages',
    badge: '[Source]',
    trace: 'Isolate delimited context -> Generate answer -> Validate citations',
    icon: Sparkles,
  },
] as const;

const API_FLOWS = [
  {
    id: 'pos-checkout',
    tab: 'POS Lock',
    method: 'POST',
    route: '/api/pos/checkout',
    steps: ['Zod.parse(items)', 'SELECT ... FOR UPDATE branch stock', 'INSERT sale + COMMIT'],
    engine: 'Express 5 + Prisma',
  },
  {
    id: 'chapa-donate',
    tab: 'Donations',
    method: 'POST',
    route: '/api/donations/verify',
    steps: ['Verify Chapa payload signature', 'Check campaign state + role scope', 'Record donation + COMMIT'],
    engine: 'Node.js + PostgreSQL',
  },
  {
    id: 'repair-booking',
    tab: 'Bookings',
    method: 'POST',
    route: '/api/repairs/book',
    steps: ['JWT guard + Zod DTO validation', 'Attach uploaded media reference', 'Persist ticket status'],
    engine: 'NestJS + Drizzle ORM',
  },
] as const;

/**
 * Shared viewport-aware auto-step hook so Service right-hand visuals cycle smoothly
 * like the reference video showcases when visible on screen and pause on hover or reduced-motion.
 */
function useShowcaseAutoStep(length: number, intervalMs: number) {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.2 });
  const prefersReduced = useReducedMotion();
  const [active, setActive] = React.useState(0);
  const [paused, setPaused] = React.useState(false);

  React.useEffect(() => {
    if (!inView || paused || prefersReduced) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [inView, paused, prefersReduced, length, intervalMs]);

  return {
    ref,
    active,
    setActive,
    prefersReduced: Boolean(prefersReduced),
    hoverProps: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
    },
  };
}

function FullstackReelPanel() {
  const { ref, active, setActive, prefersReduced, hoverProps } = useShowcaseAutoStep(
    PROJECT_REEL.length,
    2600
  );
  const current = PROJECT_REEL[active];

  return (
    <div
      ref={ref}
      {...hoverProps}
      data-service-visual="fullstack"
      className="relative w-full h-full bg-[#f4f4f5] rounded-[12px] border border-[#e4e4e7] p-3.5 sm:p-5 flex flex-col gap-3 overflow-hidden"
    >
      {/* Top Interactive Project Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e4e4e7] pb-2.5">
        <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Application showcase switcher">
          {PROJECT_REEL.map((item, idx) => {
            const selected = idx === active;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setActive(idx)}
                className={cn(
                  'font-mono text-[10px] sm:text-[11px] font-medium px-2 py-1 rounded-[6px] transition-colors',
                  selected
                    ? 'bg-[#18181b] text-white'
                    : 'bg-white text-[#52525b] border border-[#e4e4e7] hover:text-[#18181b]'
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.04em] text-[#52525b] hidden sm:inline">
          {current.tag}
        </span>
      </div>

      {/* Living Motion Showcase Viewport */}
      <div className="group/reel relative w-full aspect-[1.68] rounded-[10px] overflow-hidden bg-[#e4e4e7] border border-[#e4e4e7]">
        <AnimatePresence initial={false}>
          <motion.div
            key={current.id}
            initial={prefersReduced ? false : { opacity: 0, scale: 1.02 }}
            animate={
              prefersReduced
                ? { opacity: 1, scale: 1 }
                : { opacity: 1, scale: [1.01, 1.06], x: ['0%', '-1.8%'] }
            }
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{
              opacity: { duration: 0.35, ease: IMAGE_HOVER_EASE },
              scale: { duration: 2.5, ease: 'easeInOut' },
              x: { duration: 2.5, ease: 'easeInOut' },
            }}
            className="absolute inset-0 will-change-transform"
          >
            <Image
              src={current.image}
              alt={current.alt}
              fill
              sizes="(max-width: 1023px) calc(100vw - 64px), 540px"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Bottom Progress & Stack Overlay Bar */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-3 pt-6 pb-2.5 flex items-center justify-between gap-2 text-white">
          <span className="font-mono text-[10px] sm:text-[11px] font-medium truncate">
            {current.stack}
          </span>
          <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
            {PROJECT_REEL.map((item, idx) => (
              <span
                key={item.id}
                className={cn(
                  'h-1.5 rounded-full transition-all duration-300',
                  idx === active ? 'w-4 bg-white' : 'w-1.5 bg-white/45'
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function RagPipelinePanel() {
  const { ref, active, setActive, prefersReduced, hoverProps } = useShowcaseAutoStep(
    RAG_STAGES.length,
    2000
  );
  const current = RAG_STAGES[active];

  return (
    <div
      ref={ref}
      {...hoverProps}
      data-service-visual="ai-rag"
      className="relative w-full h-full sm:min-h-[340px] bg-[#f4f4f5] rounded-[12px] border border-[#e4e4e7] p-3.5 sm:p-5 flex flex-col justify-between gap-3 overflow-hidden"
    >
      <div className="flex items-center justify-between border-b border-[#e4e4e7] pb-2.5">
        <div className="flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-[#2563eb]" aria-hidden="true" />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.05em] text-[#18181b]">
            Grounded RAG Pipeline
          </span>
        </div>
        <span className="font-mono text-[11px] text-[#52525b] bg-white border border-[#e4e4e7] rounded-[6px] px-2 py-0.5">
          pgvector
        </span>
      </div>

      {/* Interactive & Auto-Cycling 3-Stage Pipeline */}
      <div className="flex flex-col gap-2">
        {RAG_STAGES.map((stage, idx) => {
          const isCurrent = idx === active;
          const Icon = stage.icon;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActive(idx)}
              aria-pressed={isCurrent}
              className={cn(
                'w-full text-left rounded-[10px] border p-3 flex items-center justify-between gap-3 transition-all duration-300',
                isCurrent
                  ? 'bg-[#18181b] text-white border-[#18181b] shadow-sm scale-[1.01]'
                  : 'bg-white text-[#18181b] border-[#e4e4e7] hover:border-[#a1a1aa]'
              )}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Icon
                  className={cn(
                    'w-4 h-4 shrink-0',
                    isCurrent ? 'text-[#96c7ff]' : 'text-[#2563eb]'
                  )}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="font-sans text-[13px] font-medium truncate">{stage.step}</p>
                  <p
                    className={cn(
                      'font-mono text-[11px] truncate',
                      isCurrent ? 'text-zinc-300' : 'text-[#52525b]'
                    )}
                  >
                    {stage.detail}
                  </p>
                </div>
              </div>
              <span
                className={cn(
                  'font-mono text-[10px] uppercase px-2 py-0.5 rounded shrink-0',
                  isCurrent
                    ? 'bg-white/10 border border-white/15 text-[#96c7ff]'
                    : 'bg-[#f4f4f5] text-[#52525b]'
                )}
              >
                {stage.badge}
              </span>
            </button>
          );
        })}
      </div>

      {/* Live Step Trace Readout */}
      <div className="bg-white rounded-[8px] border border-[#e4e4e7] px-3 py-2 flex items-center justify-between gap-2 overflow-hidden">
        <motion.span
          key={current.id}
          initial={prefersReduced ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="font-mono text-[11px] text-[#3f3f46] truncate"
        >
          {current.trace}
        </motion.span>
      </div>
    </div>
  );
}

function ApiDbInteractivePanel() {
  const { ref, active, setActive, prefersReduced, hoverProps } = useShowcaseAutoStep(
    API_FLOWS.length,
    2400
  );
  const flow = API_FLOWS[active];

  return (
    <div
      ref={ref}
      {...hoverProps}
      data-service-visual="api-db"
      className="relative w-full h-full sm:min-h-[340px] bg-[#f4f4f5] rounded-[12px] border border-[#e4e4e7] p-3.5 sm:p-5 flex flex-col justify-between gap-3 overflow-hidden"
    >
      {/* Interactive Route Flow Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e4e4e7] pb-2.5">
        <div className="flex items-center gap-1" role="group" aria-label="API workflow switcher">
          {API_FLOWS.map((item, idx) => {
            const selected = idx === active;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setActive(idx)}
                className={cn(
                  'font-mono text-[10px] sm:text-[11px] font-medium px-2 py-1 rounded-[6px] transition-colors',
                  selected
                    ? 'bg-[#18181b] text-white'
                    : 'bg-white text-[#52525b] border border-[#e4e4e7] hover:text-[#18181b]'
                )}
              >
                {item.tab}
              </button>
            );
          })}
        </div>
        <span className="font-mono text-[10px] sm:text-[11px] text-[#52525b] bg-white border border-[#e4e4e7] rounded-[6px] px-2 py-0.5">
          {flow.engine}
        </span>
      </div>

      {/* Animated Endpoint & Transactional Step Card */}
      <div className="bg-[#18181b] text-zinc-100 rounded-[10px] p-3.5 sm:p-4 font-mono text-[11px] sm:text-[12px] leading-[1.6] overflow-hidden">
        <motion.div
          key={flow.id}
          initial={prefersReduced ? false : { opacity: 0.2, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: IMAGE_HOVER_EASE }}
          className="flex flex-col gap-1.5"
        >
          <div className="flex items-center gap-2 pb-1.5 border-b border-white/10">
            <span className="text-[#96c7ff] font-semibold">{flow.method}</span>
            <span className="text-white truncate">{flow.route}</span>
          </div>
          {flow.steps.map((line, i) => (
            <div key={line} className="flex items-center gap-2 text-zinc-300 truncate">
              <span className="text-[#96c7ff] text-[10px]">0{i + 1}</span>
              <span className="truncate">{line}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
        <div className="bg-white rounded-[10px] border border-[#e4e4e7] p-3">
          <div className="flex items-center gap-1.5 mb-1">
            <Database className="w-3.5 h-3.5 text-[#2563eb]" aria-hidden="true" />
            <span className="font-sans text-[13px] font-medium text-[#18181b]">
              Schema &amp; ORMs
            </span>
          </div>
          <p className="font-mono text-[11px] text-[#52525b]">Prisma, Drizzle &amp; raw SQL</p>
        </div>
        <div className="bg-white rounded-[10px] border border-[#e4e4e7] p-3">
          <div className="flex items-center gap-1.5 mb-1">
            <Server className="w-3.5 h-3.5 text-[#2563eb]" aria-hidden="true" />
            <span className="font-sans text-[13px] font-medium text-[#18181b]">
              Validation &amp; Auth
            </span>
          </div>
          <p className="font-mono text-[11px] text-[#52525b]">Zod DTOs, JWT &amp; RBAC</p>
        </div>
      </div>

      <div className="hidden sm:flex items-center justify-between text-[11px] font-mono text-[#52525b] px-1">
        <span className="inline-flex items-center gap-1">
          <Check className="w-3.5 h-3.5 text-[#2563eb]" aria-hidden="true" />
          Transactional consistency
        </span>
        <span>PostgreSQL</span>
      </div>
    </div>
  );
}

/**
 * Interactive & animated visual showcase panels matching the right-hand side
 * of each Services card in the Framer reference.
 */
export function ServiceVisual({ type }: { type: ServiceOffering['visualType'] }) {
  if (type === 'fullstack') return <FullstackReelPanel />;
  if (type === 'ai-rag') return <RagPipelinePanel />;
  return <ApiDbInteractivePanel />;
}
