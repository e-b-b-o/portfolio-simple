import * as React from 'react';
import { ENGINEERING_NOTES } from '@/data/notes';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/animations/Reveal';
import { NoteRowCard } from '@/features/notes/NoteRowCard';

/**
 * Reference-matched Notes section:
 * Desktop renders horizontal #F4F4F5 rows and mobile stacks full-width cards.
 */
export function NotesSection() {
  const featuredNotes = ENGINEERING_NOTES.slice(0, 3);

  return (
    <section
      id="notes"
      className="bg-white py-20 md:py-24 xl:py-[120px] px-4 md:px-5"
    >
      <div className="max-w-[1200px] mx-auto flex flex-col gap-10 md:gap-12">
        <Reveal>
          <SectionHeader
            eyebrow="Notes"
            headingPrimary="Engineering notes"
            headingMuted="from real builds."
            description="Concise technical write-ups covering RAG grounding, PostgreSQL concurrency, and transactional architecture across my projects."
            ctaLabel="Read all notes"
            ctaHref="/notes"
          />
        </Reveal>

        <div className="flex flex-col gap-3.5">
          {featuredNotes.map((note, idx) => (
            <Reveal key={note.slug} delay={idx * 0.08}>
              <NoteRowCard note={note} headingTag="h3" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
