'use client';

import * as React from 'react';
import { Mail, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '@/data/faq';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/animations/Reveal';
import { cn } from '@/lib/utils';

/**
 * Reference-matched FAQ accordion:
 * #F4F4F5 rounded rows, uppercase JetBrains Mono questions, smooth CSS grid-row
 * expansion, rotating + icon, tactile press feedback, and keyboard accessibility.
 */
export function FaqSection() {
  const [openId, setOpenId] = React.useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="bg-white py-20 md:py-24 xl:py-[120px] px-4 md:px-5 border-t border-[#f4f4f5]"
    >
      <div className="max-w-[1200px] mx-auto flex flex-col gap-10 md:gap-12">
        <Reveal>
          <SectionHeader
            eyebrow="FAQ"
            headingPrimary="Questions,"
            headingMuted="answered."
            description="Clear answers about my technical focus, workflow, and how projects are scoped. Have something specific in mind?"
            ctaLabel="Contact"
            ctaHref="/contact"
            ctaIcon={<Mail className="w-3.5 h-3.5 text-[#18181b]" aria-hidden="true" />}
          />
        </Reveal>

        <div className="flex flex-col gap-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            const btnId = `${item.id}-button`;

            return (
              <Reveal key={item.id} delay={idx * 0.05}>
                <div className="bg-[#f4f4f5] rounded-[12px] transition-colors duration-200 hover:bg-[#ededf0]">
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(item.id)}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left rounded-[12px] active:scale-[0.996] transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18181b]"
                  >
                    <span className="font-mono text-[13px] sm:text-[14px] font-medium uppercase tracking-[0.02em] text-[#18181b]">
                      {item.question}
                    </span>
                    <Plus
                      aria-hidden="true"
                      className={cn(
                        'w-4 h-4 text-[#18181b] shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                        isOpen && 'rotate-45'
                      )}
                    />
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className={cn(
                      'grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 sm:px-6 pb-5 pt-0.5 font-sans text-[15px] leading-[1.6] text-[#52525b] max-w-[780px]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
