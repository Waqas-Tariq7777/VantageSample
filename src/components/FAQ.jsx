import React, { useState } from 'react';
import { FiMinus, FiPlus } from 'react-icons/fi';

const FAQ_ITEMS = [
  {
    question: 'What workspace options do you offer?',
    answer:
      'We provide virtual offices, coworking desks, dedicated desks, private offices, and team office solutions.',
  },
  {
    question: 'Are flexible monthly plans available?',
    answer:
      'Yes. We offer flexible monthly workspace plans for coworking, dedicated desks, virtual offices, and private offices without long-term traditional lease commitments.',
  },
  {
    question: 'Is your location accessible by public transit?',
    answer:
      'Yes. Vantage Business Centre is located at 515 West Pender Street in Downtown Vancouver, just steps from Waterfront Station, SkyTrain, SeaBus, and major bus routes.',
  },
  {
    question: 'Can startups and remote teams use the space?',
    answer:
      'Yes. Our workspaces are designed for startups, remote teams, freelancers, consultants, and growing businesses needing flexible or dedicated space in Downtown Vancouver.',
  },
  {
    question: 'Are meeting rooms included?',
    answer:
      'Access to shared business areas and meeting spaces depends on your selected workspace plan, and meeting rooms can also be booked for client meetings, presentations, and team discussions.',
  },
];

/**
 * "Frequently Asked Questions" accordion section matching the reference layout:
 * Centered header with blue dash eyebrow, sharp bordered accordion container,
 * blue active question + minus icon, and plus icon on collapsed rows.
 */
export default function FAQ({
  heading = (
    <>
      Common Questions About Our Workspace{' '}
      <span className="italic text-[#1d5ec4]">Solutions</span>
    </>
  ),
  items = FAQ_ITEMS,
}) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      aria-labelledby="faq-heading"
      className="bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1040px] px-4 sm:px-6 lg:px-8">
        {/* Centered Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-slate-700">
            <span className="h-[2px] w-3.5 bg-[#1d5ec4]" aria-hidden="true" />
            <span>Frequently Asked Questions</span>
          </div>

          <h2
            id="faq-heading"
            className="font-instrument mt-3 text-4xl font-normal leading-[1.15] tracking-tight text-slate-900 sm:text-5xl"
          >
            {heading}
          </h2>
        </div>

        {/* Bordered Accordion List */}
        <div className="mt-10 divide-y divide-slate-200 border border-slate-200 bg-white">
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                  id={`faq-trigger-${index}`}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-slate-50/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1f62d1]"
                >
                  <span
                    className={`text-[15px] font-semibold ${
                      isOpen ? 'text-[#1f62d1]' : 'text-slate-900'
                    }`}
                  >
                    {item.question}
                  </span>
                  <span
                    className={`shrink-0 ${
                      isOpen ? 'text-[#1f62d1]' : 'text-slate-900'
                    }`}
                  >
                    {isOpen ? (
                      <FiMinus className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <FiPlus className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>
                </button>

                <div
                  id={`faq-panel-${index}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${index}`}
                  className={`grid transition-all duration-200 ease-out ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-slate-100 px-6 py-5 text-[13.5px] leading-relaxed text-slate-600">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
