import React from 'react';

const PROCESS_STEPS = [
  {
    step: 'Step 1',
    title: 'Business Consultation',
    description:
      'We learn about your business goals, services, and target audience.',
  },
  {
    step: 'Step 2',
    title: 'Planning & Strategy',
    description:
      'We create a website structure focused on user experience and business growth.',
  },
  {
    step: 'Step 3',
    title: 'Design & Development',
    description:
      'Modern responsive websites are built around performance and branding.',
  },
  {
    step: 'Step 4',
    title: 'Launch & Optimization',
    description:
      'Your website is optimized for performance, responsiveness, and long-term scalability.',
  },
];

export default function WebsiteDevProcess() {
  return (
    <section
      aria-labelledby="website-dev-process-heading"
      className="bg-[#1f62d1] py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Centered Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2.5 text-[11.5px] font-bold uppercase tracking-[0.16em] text-white">
            <span className="h-[2px] w-4 bg-white" aria-hidden="true" />
            <span>OUR PROCESS</span>
          </div>
          <h2
            id="website-dev-process-heading"
            className="font-instrument mt-3 text-4xl font-normal leading-[1.08] tracking-tight text-white sm:text-5xl"
          >
            Simple &amp; Professional Website Development
          </h2>
        </div>

        {/* 4 Curved Ice-Blue Step Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-tl-xl rounded-tr-xl rounded-bl-xl rounded-br-[96px] bg-[#eef4ff] p-7 shadow-md transition-transform duration-200 hover:-translate-y-1 sm:p-8"
            >
              <p className="font-instrument text-[20px] font-normal text-[#1f62d1]">
                {item.step}
              </p>
              <h3 className="font-instrument mt-1.5 text-[23px] font-normal leading-snug text-[#0b132b]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#475569]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
