import * as React from 'react';
import { Check, Database, FileText, Layers, Lock, Search, Server, Sparkles } from 'lucide-react';
import type { ServiceOffering } from '@/types/portfolio';

/**
 * Clean architectural visual panels matching the right-hand showcase inside
 * each Services card of the Framer reference.
 */
export function ServiceVisual({ type }: { type: ServiceOffering['visualType'] }) {
  if (type === 'fullstack') {
    return (
      <div className="relative w-full h-full min-h-[280px] sm:min-h-[340px] bg-[#f4f4f5] rounded-[12px] border border-[#e4e4e7] p-5 sm:p-6 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between border-b border-[#e4e4e7] pb-3.5">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#2563eb]" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.05em] text-[#18181b]">
              Application Architecture
            </span>
          </div>
          <span className="font-mono text-[11px] text-[#71717a] bg-white border border-[#e4e4e7] rounded-[6px] px-2 py-0.5">
            TypeScript
          </span>
        </div>

        <div className="flex flex-col gap-3 my-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-white rounded-[10px] border border-[#e4e4e7] p-4 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-[#18181b]">
                <Layers className="w-4 h-4 text-[#2563eb]" aria-hidden="true" />
                <span className="font-sans text-[14px] font-medium">Frontend Layer</span>
              </div>
              <p className="font-mono text-[11px] leading-[1.55] text-[#52525b]">
                Next.js App Router, React 19, Tailwind CSS, accessible UI workflows
              </p>
            </div>
            <div className="bg-white rounded-[10px] border border-[#e4e4e7] p-4 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-[#18181b]">
                <Lock className="w-4 h-4 text-[#2563eb]" aria-hidden="true" />
                <span className="font-sans text-[14px] font-medium">Auth &amp; Roles</span>
              </div>
              <p className="font-mono text-[11px] leading-[1.55] text-[#52525b]">
                JWT &amp; cookie auth, RBAC permissions, branch &amp; admin scoping
              </p>
            </div>
          </div>

          <div className="bg-white rounded-[10px] border border-[#e4e4e7] px-4 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Database className="w-4 h-4 text-[#2563eb] shrink-0" aria-hidden="true" />
              <span className="font-sans text-[13px] font-medium text-[#18181b]">
                API &amp; PostgreSQL Data Layer
              </span>
            </div>
            <span className="font-mono text-[11px] text-[#71717a]">NestJS / Express / Prisma</span>
          </div>
        </div>

        <div className="bg-[#18181b] text-white rounded-[10px] p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-col gap-0.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.05em] text-zinc-400">
              End-to-End Delivery
            </span>
            <span className="font-sans text-[14px] font-medium">
              UI + API + Database + Deployment
            </span>
          </div>
          <span className="inline-flex items-center gap-1 font-mono text-[11px] bg-white/10 border border-white/15 rounded-[6px] px-2.5 py-1 text-zinc-100">
            <Check className="w-3 h-3 text-[#96c7ff]" aria-hidden="true" />
            Verified Flow
          </span>
        </div>
      </div>
    );
  }

  if (type === 'ai-rag') {
    return (
      <div className="relative w-full h-full min-h-[280px] sm:min-h-[340px] bg-[#f4f4f5] rounded-[12px] border border-[#e4e4e7] p-5 sm:p-6 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between border-b border-[#e4e4e7] pb-3.5">
          <div className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#2563eb]" aria-hidden="true" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.05em] text-[#18181b]">
              Grounded RAG Pipeline
            </span>
          </div>
          <span className="font-mono text-[11px] text-[#71717a] bg-white border border-[#e4e4e7] rounded-[6px] px-2 py-0.5">
            pgvector
          </span>
        </div>

        <div className="flex flex-col gap-2.5 my-4">
          <div className="bg-white rounded-[10px] border border-[#e4e4e7] p-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <FileText className="w-4 h-4 text-[#2563eb] shrink-0" aria-hidden="true" />
              <div>
                <p className="font-sans text-[13px] font-medium text-[#18181b]">
                  1. Document Ingestion Queue
                </p>
                <p className="font-mono text-[11px] text-[#71717a]">
                  BullMQ + Redis chunking &amp; embeddings
                </p>
              </div>
            </div>
            <span className="font-mono text-[10px] uppercase bg-[#f4f4f5] px-2 py-1 rounded text-[#52525b]">
              Async
            </span>
          </div>

          <div className="bg-white rounded-[10px] border border-[#e4e4e7] p-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Search className="w-4 h-4 text-[#2563eb] shrink-0" aria-hidden="true" />
              <div>
                <p className="font-sans text-[13px] font-medium text-[#18181b]">
                  2. Semantic Vector Retrieval
                </p>
                <p className="font-mono text-[11px] text-[#71717a]">
                  PostgreSQL pgvector similarity + role scoping
                </p>
              </div>
            </div>
            <span className="font-mono text-[10px] uppercase bg-[#f4f4f5] px-2 py-1 rounded text-[#52525b]">
              Indexed
            </span>
          </div>

          <div className="bg-[#18181b] text-white rounded-[10px] p-3.5 flex items-center justify-between gap-3">
            <div>
              <p className="font-sans text-[13px] font-medium">
                3. Source-Grounded Generation
              </p>
              <p className="font-mono text-[11px] text-zinc-400">
                Gemini completion verified against retrieved passages
              </p>
            </div>
            <span className="font-mono text-[11px] bg-white/10 border border-white/15 px-2 py-0.5 rounded text-[#96c7ff]">
              [Source]
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full min-h-[280px] sm:min-h-[340px] bg-[#f4f4f5] rounded-[12px] border border-[#e4e4e7] p-5 sm:p-6 flex flex-col justify-between overflow-hidden">
      <div className="flex items-center justify-between border-b border-[#e4e4e7] pb-3.5">
        <div className="flex items-center gap-2">
          <Server className="w-3.5 h-3.5 text-[#2563eb]" aria-hidden="true" />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.05em] text-[#18181b]">
            API &amp; Relational Data
          </span>
        </div>
        <span className="font-mono text-[11px] text-[#71717a] bg-white border border-[#e4e4e7] rounded-[6px] px-2 py-0.5">
          PostgreSQL
        </span>
      </div>

      <div className="bg-[#18181b] text-zinc-100 rounded-[10px] p-4 font-mono text-[12px] leading-[1.65] my-4 overflow-x-auto">
        <div className="text-zinc-400 text-[11px] mb-1.5">{`// Transactional API workflow`}</div>
        <div>
          <span className="text-[#96c7ff]">POST</span> /api/orders &rarr; Zod.parse(body)
        </div>
        <div className="text-zinc-300">
          BEGIN &rarr; lock rows &rarr; verify stock &rarr; COMMIT
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white rounded-[10px] border border-[#e4e4e7] p-3.5">
          <div className="flex items-center gap-1.5 mb-1">
            <Database className="w-3.5 h-3.5 text-[#2563eb]" aria-hidden="true" />
            <span className="font-sans text-[13px] font-medium text-[#18181b]">
              Schema &amp; ORMs
            </span>
          </div>
          <p className="font-mono text-[11px] text-[#52525b]">Prisma, Drizzle &amp; raw SQL</p>
        </div>
        <div className="bg-white rounded-[10px] border border-[#e4e4e7] p-3.5">
          <div className="flex items-center gap-1.5 mb-1">
            <Check className="w-3.5 h-3.5 text-[#2563eb]" aria-hidden="true" />
            <span className="font-sans text-[13px] font-medium text-[#18181b]">
              API Frameworks
            </span>
          </div>
          <p className="font-mono text-[11px] text-[#52525b]">NestJS, Express 5 &amp; Node.js</p>
        </div>
      </div>
    </div>
  );
}
