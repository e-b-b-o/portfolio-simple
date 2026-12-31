import type { Metadata } from 'next';
import { ENGINEERING_NOTES } from '@/data/notes';
import { Reveal } from '@/components/animations/Reveal';
import { NoteRowCard } from '@/features/notes/NoteRowCard';

export const metadata: Metadata = {
  title: 'Notes',
  description:
    'Technical notes by Ebisa Getachew on grounded RAG pipelines, PostgreSQL concurrency, and full-stack architecture.',
};

export default function NotesPage() {
  return (
    <div className="bg-white pt-28 md:pt-36 pb-24 px-4 md:px-5">
      <div className="max-w-[1200px] mx-auto flex flex-col gap-12">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h1 className="ref-display-h1 text-[40px] sm:text-[48px] md:text-[56px] text-[#18181b]">
              Notes <span className="text-[#71717a]">from real builds.</span>
            </h1>
            <p className="font-sans text-[15px] leading-[1.6] text-[#52525b] max-w-[420px]">
              Implementation notes documenting architectural choices and edge cases across my
              verified full-stack and AI projects.
            </p>
          </div>
        </Reveal>

        <div className="flex flex-col gap-3.5">
          {ENGINEERING_NOTES.map((note, idx) => (
            <Reveal key={note.slug} delay={idx * 0.08}>
              <NoteRowCard note={note} showExcerpt headingTag="h2" />
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
