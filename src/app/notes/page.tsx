import type { Metadata } from 'next';
import { ENGINEERING_NOTES } from '@/data/notes';
import { Reveal } from '@/components/animations/Reveal';
import { NoteRowCard } from '@/features/notes/NoteRowCard';
import { PageSplitHeader } from '@/components/layout/PageSplitHeader';

export const metadata: Metadata = {
  title: 'Notes',
  description:
    'Technical notes by Ebisa Getachew on grounded RAG pipelines, PostgreSQL concurrency, and full-stack architecture.',
};

export default function NotesPage() {
  return (
    <div className="bg-[#fafafa] pt-28 min-[810px]:pt-[160px] pb-20 min-[810px]:pb-[120px] px-4 md:px-5">
      <div className="max-w-[1200px] mx-auto flex flex-col gap-12 min-[810px]:gap-[72px]">
        <div className="flex flex-col gap-4">
          <PageSplitHeader primary="Notes" muted="From real builds." />
          <p className="font-sans text-[15px] leading-[1.6] text-[#52525b] max-w-[520px]">
            Implementation notes documenting architectural choices and edge cases across my
            verified full-stack and AI projects.
          </p>
        </div>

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
