'use client';

import * as React from 'react';
import { SERVICES } from '@/data/services';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/animations/Reveal';
import { StickyServiceCard } from '@/features/services/StickyServiceCard';

/**
 * Reference-matched Services section ("Three ways I can help."):
 * #F4F4F5 surface with sticky-stacked white cards, scroll-linked depth scaling
 * on both desktop and mobile, and scope-dependent pricing.
 */
export function ServicesSection() {
  const stackRef = React.useRef<HTMLDivElement>(null);

  return (
    <section
      id="services"
      className="bg-[#f4f4f5] py-20 md:py-24 xl:py-[120px] px-4 md:px-5"
    >
      <div className="max-w-[1200px] mx-auto flex flex-col gap-10 md:gap-12">
        <Reveal>
          <SectionHeader
            eyebrow="Services"
            headingPrimary="Three ways"
            headingMuted="I can help."
            description="Tailored full-stack, AI, and backend engineering. Pricing depends on project scope—determined by requirements, complexity, features, and technical needs."
          />
        </Reveal>

        <div ref={stackRef} className="relative flex flex-col gap-6 sm:gap-10 md:gap-16 pb-6 md:pb-12">
          {SERVICES.map((service, index) => (
            <StickyServiceCard
              key={service.id}
              service={service}
              index={index}
              containerRef={stackRef}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
