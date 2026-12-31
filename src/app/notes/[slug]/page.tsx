import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ENGINEERING_NOTES } from '@/data/notes';
import { SmartBackButton } from '@/components/navigation/SmartBackButton';
import { Reveal } from '@/components/animations/Reveal';
import { BlobImageReveal } from '@/components/animations/BlobImageReveal';

export function generateStaticParams() {
  return ENGINEERING_NOTES.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const note = ENGINEERING_NOTES.find((item) => item.slug === slug);
  if (!note) return { title: 'Note Not Found' };

  return {
    title: note.title,
    description: note.excerpt,
  };
}

export default async function NoteDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const note = ENGINEERING_NOTES.find((item) => item.slug === slug);
  if (!note) notFound();

  return (
    <article className="bg-[#f4f4f5] pt-28 min-[810px]:pt-[160px] pb-20 min-[810px]:pb-[120px] px-4 md:px-5">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <aside className="lg:col-span-4 lg:sticky lg:top-28 flex flex-col gap-5">
          <SmartBackButton
            fallbackHref="/notes"
            storageKey="notes_origin"
            label="Back to previous page"
          />

          <div className="flex flex-col gap-2.5">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#52525b]">
              {note.category}
            </span>
            <h1 className="ref-service-title text-[26px] sm:text-[30px] text-[#18181b]">
              {note.title}
            </h1>
            <p className="font-sans text-[15px] leading-[1.6] text-[#52525b]">{note.excerpt}</p>
          </div>

          <div className="flex items-center gap-4 font-mono text-[12px] text-[#52525b] pt-3 border-t border-[#e4e4e7]">
            <span>{note.projectContext}</span>
            <span>&middot;</span>
            <span>{note.readTime}</span>
          </div>
        </aside>

        <div className="lg:col-span-8 flex flex-col gap-8">
          <div className="relative w-full aspect-[1.6] rounded-[16px] overflow-hidden bg-white p-1.5 border border-[#e4e4e7]/70">
            <div className="relative w-full h-full rounded-[12px] overflow-hidden bg-white">
              <BlobImageReveal className="w-full h-full">
                <Image
                  src={note.coverImage}
                  alt={note.coverAlt}
                  fill
                  priority
                  sizes="(max-width: 1023px) 100vw, 760px"
                  className="object-cover"
                />
              </BlobImageReveal>
            </div>
          </div>

          <Reveal>
            <div className="flex flex-col gap-4">
              {note.leadParagraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="font-sans text-[16px] leading-[1.7] text-[#3f3f46]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          <div className="flex flex-col gap-8 pt-2">
            {note.sections.map((section, idx) => (
              <Reveal key={section.number} delay={idx * 0.06}>
                <section className="flex flex-col gap-3">
                  <h2 className="ref-service-title text-[22px] sm:text-[26px] text-[#18181b]">
                    {section.number}. {section.heading}
                  </h2>
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="font-sans text-[16px] leading-[1.7] text-[#3f3f46]"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {section.codeSnippet ? (
                    <div className="bg-[#18181b] text-zinc-100 rounded-[12px] p-4 sm:p-5 mt-1 overflow-x-auto">
                      <div className="font-mono text-[11px] text-zinc-400 mb-2">
                        {section.codeSnippet.filename}
                      </div>
                      <pre className="font-mono text-[12px] leading-[1.65] whitespace-pre">
                        <code>{section.codeSnippet.code}</code>
                      </pre>
                    </div>
                  ) : null}
                </section>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
