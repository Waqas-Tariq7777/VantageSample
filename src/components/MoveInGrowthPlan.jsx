import React from 'react';
import {
  FiCalendar,
  FiCheckCircle,
  FiClipboard,
  FiCompass,
} from 'react-icons/fi';

const MOVE_IN_STEPS = [
  {
    step: '01',
    title: 'Tell Us What You Need',
    description:
      'Share your team size, preferred office type and expected move-in date.',
    icon: FiClipboard,
  },
  {
    step: '02',
    title: 'Explore Suitable Offices',
    description:
      'The Vantage team helps you explore suitable workspace options, availability and pricing.',
    icon: FiCompass,
  },
  {
    step: '03',
    title: 'Visit Your Preferred Office',
    description:
      'Schedule a tour to explore the workspace, review the facilities and decide whether it meets your requirements.',
    icon: FiCalendar,
  },
  {
    step: '04',
    title: 'Confirm & Move In',
    description:
      'Complete the required agreement and prepare to start working from your new workspace.',
    icon: FiCheckCircle,
  },
];

/**
 * "Your Move-In & Office Growth Plan" section placed below Business Solutions.
 * Presents the 4-step move-in journey, an illustrative Small Office -> Team Office
 * growth progression, and a Book a Tour CTA.
 */
export default function MoveInGrowthPlan() {
  return (
    <section
      aria-labelledby="move-in-growth-heading"
      className="border-t border-slate-200/70 bg-slate-50 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Section Introduction */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-[#eaf3ff] px-3.5 py-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#1d5ec4]">
            Simple Office Transition
          </span>
          <h2
            id="move-in-growth-heading"
            className="font-instrument mt-3.5 text-4xl font-normal tracking-tight text-slate-900 sm:text-5xl"
          >
            Your Move-In &amp;{' '}
            <span className="italic text-[#1d5ec4]">Office Growth Plan</span>
          </h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-slate-600">
            Finding the right workspace should be simple. From understanding your
            requirements to moving into your new office, Vantage Business Centre
            helps you explore suitable workspace options and take the next step
            with confidence.
          </p>
        </div>

        {/* Four-Step Move-In Process */}
        <div className="relative mt-14">
          {/* Connecting Line across desktop steps */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[12%] right-[12%] top-11 hidden h-[2px] bg-[#1f62d1]/20 lg:block"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {MOVE_IN_STEPS.map((item) => {
              const StepIcon = item.icon;
              return (
                <article
                  key={item.step}
                  className="group relative flex flex-col rounded-xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#1f62d1]/40 hover:shadow-[0_14px_32px_rgba(29,94,196,0.08)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-xl bg-[#eff6ff] text-[#1f62d1] ring-4 ring-white transition-colors duration-200 group-hover:bg-[#1f62d1] group-hover:text-white">
                      <StepIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-[12px] font-bold tracking-wider text-slate-400 group-hover:text-[#1f62d1]">
                      STEP {item.step}
                    </span>
                  </div>

                  <h3 className="mt-5 text-[17.5px] font-bold leading-snug text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
