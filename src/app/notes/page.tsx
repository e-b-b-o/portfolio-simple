import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ENGINEERING_NOTES } from '@/data/notes';

export const metadata: Metadata = {
  title: 'Notes',
  description:
    'Technical notes by Ebisa Getachew on grounded RAG pipelines, PostgreSQL concurrency, and full-stack architecture.',
};

export default function NotesPage() {
  return (
    <div className="bg-white pt-28 md:pt-36 pb-24 px-4 md:px-5">
      <div className="max-w-[1200px] mx-auto flex flex-col gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h1 className="ref-display-h1 text-[40px] sm:text-[48px] md:text-[56px] text-[#18181b]">
            Notes <span className="text-[#71717a]">from real builds.</span>
          </h1>
          <p className="font-sans text-[15px] leading-[1.6] text-[#52525b] max-w-[420px]">
            Implementation notes documenting architectural choices and edge cases across my
            verified full-stack and AI projects.
          </p>
        </div>

        <div className="flex flex-col gap-3.5">
          {ENGINEERING_NOTES.map((note) => (
            <Link
              key={note.slug}
              href={`/notes/${note.slug}`}
              className="group bg-[#f4f4f5] hover:bg-[#ededf0] rounded-[14px] p-3 sm:p-3.5 flex flex-col min-[810px]:flex-row min-[810px]:items-center gap-4 min-[810px]:gap-6 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18181b]"
            >
              <div className="relative w-full min-[810px]:w-[180px] aspect-[1.6] min-[810px]:h-[114px] min-[810px]:aspect-auto rounded-[10px] overflow-hidden bg-[#e4e4e7] shrink-0">
                <Image
                  src={note.coverImage}
                  alt={note.coverAlt}
                  fill
                  sizes="(max-width: 809px) calc(100vw - 56px), 180px"
                  className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
              </div>

              <div className="flex-1 flex flex-col gap-1.5 px-1 min-[810px]:px-0">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.05em] text-[#71717a]">
                  {note.category} &middot; {note.projectContext}
                </span>
                <h2 className="font-sans text-[18px] sm:text-[20px] font-medium leading-[1.3] tracking-[-0.01em] text-[#18181b] group-hover:text-[#2563eb] transition-colors">
                  {note.title}
                </h2>
                <p className="font-sans text-[14px] text-[#52525b] max-w-[680px]">
                  {note.excerpt}
                </p>
              </div>

              <div className="flex items-center justify-between min-[810px]:justify-end gap-3 px-1 min-[810px]:pr-4 pb-1 min-[810px]:pb-0 shrink-0">
                <span className="font-mono text-[12px] font-medium uppercase tracking-[0.04em] text-[#71717a]">
                  {note.readTime}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[12px] font-semibold text-[#18181b]">
                  <span className="min-[810px]:hidden">Read note</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
