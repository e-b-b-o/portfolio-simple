import * as React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { SERVICES } from '@/data/services';
import { ActionButton } from '@/components/ui/ActionButton';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ServiceVisual } from '@/features/services/ServiceVisual';
import { cn } from '@/lib/utils';

const STICKY_TOP_CLASSES = [
  'min-[900px]:sticky min-[900px]:top-[96px]',
  'min-[900px]:sticky min-[900px]:top-[112px]',
  'min-[900px]:sticky min-[900px]:top-[128px]',
];

/**
 * Reference-matched Services section ("Three ways I can help."):
 * #F4F4F5 surface with sticky-stacked white cards, capabilities, visual panels,
 * and scope-dependent pricing (no fixed prices or invented rates).
 */
export function ServicesSection() {
  return (
    <section
      id="services"
      className="bg-[#f4f4f5] py-20 md:py-24 xl:py-[120px] px-4 md:px-5"
    >
      <div className="max-w-[1200px] mx-auto flex flex-col gap-10 md:gap-12">
        <SectionHeader
          eyebrow="Services"
          headingPrimary="Three ways"
          headingMuted="I can help."
          description="Tailored full-stack, AI, and backend engineering. Pricing depends on project scope—determined by requirements, complexity, features, and technical needs."
        />

        <div className="flex flex-col gap-6">
          {SERVICES.map((service, index) => (
            <article
              key={service.id}
              className={cn(
                'bg-white rounded-[18px] p-5 sm:p-6 md:p-7 border border-[#e4e4e7]/80 shadow-sticky-card grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center',
                STICKY_TOP_CLASSES[index] ?? ''
              )}
            >
              {/* Left Column */}
              <div className="lg:col-span-6 flex flex-col items-start gap-5">
                <span className="inline-flex items-center font-mono text-[11px] font-semibold uppercase tracking-[0.05em] text-[#52525b] border border-[#e4e4e7] bg-[#fafafa] rounded-[6px] px-2.5 py-1">
                  {service.badge}
                </span>

                <h3 className="ref-service-title text-[22px] sm:text-[26px] md:text-[28px] text-[#18181b]">
                  {service.title}
                </h3>

                <p className="font-sans text-[15px] leading-[1.55] text-[#52525b]">
                  {service.description}
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 w-full">
                  {service.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-2 font-sans text-[14px] text-[#3f3f46]"
                    >
                      <Check
                        className="w-4 h-4 text-[#2563eb] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>

                {/* Scope-Based Pricing & CTA (No Fixed Prices) */}
                <div className="w-full pt-4 mt-1 border-t border-[#e4e4e7] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-col gap-1 min-w-0">
                    <span className="font-mono text-[15px] sm:text-[16px] font-medium tracking-[-0.03em] text-[#18181b]">
                      {service.pricingNote}
                    </span>
                    <span className="font-sans text-[13px] text-[#71717a]">
                      Scoped by {service.pricingFactors.join(', ').toLowerCase()}
                    </span>
                  </div>

                  <ActionButton
                    href={service.ctaHref}
                    variant="dark"
                    size="md"
                    className="shrink-0"
                    trailingIcon={<ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />}
                  >
                    {service.ctaLabel}
                  </ActionButton>
                </div>
              </div>

              {/* Right Column Visual Showcase */}
              <div className="lg:col-span-6 w-full h-full">
                <ServiceVisual type={service.visualType} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
