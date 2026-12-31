'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import type { EngineeringNote } from '@/types/portfolio';

interface NoteRowCardProps {
  note: EngineeringNote;
  showExcerpt?: boolean;
  headingTag?: 'h2' | 'h3';
}

/**
 * Reference-matched Note row card:
 * Horizontal on desktop (180x114 rounded WebP left, category + title, read time right)
 * and stacked vertical card on mobile. Records navigation origin so returning from
 * a note opened on the homepage restores the homepage cleanly.
 */
export function NoteRowCard({
  note,
  showExcerpt = false,
  headingTag = 'h3',
}: NoteRowCardProps) {
  const pathname = usePathname();
  const Heading = headingTag;

  const recordOrigin = () => {
    try {
      sessionStorage.setItem('notes_origin', pathname || '/');
      if (pathname === '/' && window.location.hash) {
        window.history.replaceState(window.history.state, '', '/');
      }
    } catch {
      // Ignore storage or history errors in restricted browsing modes
    }
  };

  return (
    <Link
      href={`/notes/${note.slug}`}
      onClick={recordOrigin}
      className="group bg-[#f4f4f5] hover:bg-[#ededf0] active:scale-[0.992] rounded-[14px] p-3 sm:p-3.5 flex flex-col min-[810px]:flex-row min-[810px]:items-center gap-4 min-[810px]:gap-6 transition-[background-color,transform] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18181b]"
    >
      <div className="relative w-full min-[810px]:w-[180px] aspect-[1.6] min-[810px]:h-[114px] min-[810px]:aspect-auto rounded-[10px] overflow-hidden bg-[#e4e4e7] shrink-0">
        <Image
          src={note.coverImage}
          alt={note.coverAlt}
          fill
          sizes="(max-width: 809px) calc(100vw - 56px), 180px"
          className="object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
      </div>

      <div className="flex-1 flex flex-col gap-1.5 px-1 min-[810px]:px-0">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.05em] text-[#52525b]">
          {note.category} &middot; {note.projectContext}
        </span>
        <Heading className="font-sans text-[18px] sm:text-[20px] font-medium leading-[1.3] tracking-[-0.01em] text-[#18181b] group-hover:text-[#2563eb] transition-colors">
          {note.title}
        </Heading>
        {showExcerpt ? (
          <p className="font-sans text-[14px] text-[#52525b] max-w-[680px]">{note.excerpt}</p>
        ) : null}
      </div>

      <div className="flex items-center justify-between min-[810px]:justify-end gap-3 px-1 min-[810px]:pr-4 pb-1 min-[810px]:pb-0 shrink-0">
        <span className="font-mono text-[12px] font-medium uppercase tracking-[0.04em] text-[#52525b]">
          {note.readTime}
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[12px] font-semibold text-[#18181b] min-[810px]:opacity-65 min-[810px]:group-hover:opacity-100 min-[810px]:group-hover:translate-x-0.5 min-[810px]:group-hover:-translate-y-0.5 transition-all duration-200">
          <span className="min-[810px]:hidden">Read note</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
