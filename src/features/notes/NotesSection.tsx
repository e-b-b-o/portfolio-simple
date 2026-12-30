import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ENGINEERING_NOTES } from '@/data/notes';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/animations/Reveal';

/**
 * Reference-matched Notes section:
 * Desktop renders sleek horizontal #F4F4F5 rows (180x114 thumbnail left, category + title,
 * read time right). Mobile stacks full-width card thumbnail top with bottom meta row.
 */
export function NotesSection() {
  const featuredNotes = ENGINEERING_NOTES.slice(0, 3);

  return (
    <section
      id="notes"
      className="bg-white py-20 md:py-24 xl:py-[120px] px-4 md:px-5"
    >
      <div className="max-w-[1200px] mx-auto flex flex-col gap-10 md:gap-12">
        <SectionHeader
          eyebrow="Notes"
          headingPrimary="Engineering notes"
          headingMuted="from real builds."
          description="Concise technical write-ups covering RAG grounding, PostgreSQL concurrency, and transactional architecture across my projects."
          ctaLabel="Read all notes"
          ctaHref="/notes"
        />

        <div className="flex flex-col gap-3.5">
          {featuredNotes.map((note, idx) => (
            <Reveal key={note.slug} delay={idx * 0.05}>
              <Link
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
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.05em] text-[#52525b]">
                    {note.category} &middot; {note.projectContext}
                  </span>
                  <h3 className="font-sans text-[18px] sm:text-[20px] font-medium leading-[1.3] tracking-[-0.01em] text-[#18181b] group-hover:text-[#2563eb] transition-colors">
                    {note.title}
                  </h3>
                </div>

                <div className="flex items-center justify-between min-[810px]:justify-end gap-3 px-1 min-[810px]:pr-4 pb-1 min-[810px]:pb-0 shrink-0">
                  <span className="font-mono text-[12px] font-medium uppercase tracking-[0.04em] text-[#52525b]">
                    {note.readTime}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[12px] font-semibold text-[#18181b] min-[810px]:opacity-60 min-[810px]:group-hover:opacity-100 transition-opacity">
                    <span className="min-[810px]:hidden">Read note</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
