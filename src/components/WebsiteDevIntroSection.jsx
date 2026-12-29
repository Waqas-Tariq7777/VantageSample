import React from 'react';
import illustrationImg from '../assets/vantage-web-design-illustration.png';

export default function WebsiteDevIntroSection() {
  return (
    <section
      aria-labelledby="website-dev-intro-heading"
      className="bg-white py-14 sm:py-18 lg:py-22"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Curved Bottom-Right Image matching other pages */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl rounded-br-[110px] border border-[#1f62d1]/15 bg-gradient-to-br from-[#eef4ff] to-[#f4f7fc] shadow-sm sm:rounded-br-[125px]">
              <img
                src={illustrationImg}
                alt="Modern website design and development illustration for Vantage Business Centre"
                className="h-[290px] w-full scale-[1.14] object-cover object-center mix-blend-multiply sm:h-[360px]"
              />
            </div>
          </div>

          {/* Right Column: Eyebrow, Multi-Color Theme Heading & Copy */}
          <div className="lg:col-span-6">
            <span className="inline-block rounded-full bg-[#eef4ff] px-4 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#1f62d1]">
              MODERN DIGITAL EXPERIENCES
            </span>

            <h2
              id="website-dev-intro-heading"
              className="font-instrument mt-4 text-4xl font-bold leading-[1.08] tracking-tight text-[#14123A] sm:text-[46px]"
            >
              Professional websites{' '}
              <span className="text-[#1f62d1]">designed for</span>{' '}
              <span className="bg-gradient-to-r from-[#1f62d1] via-[#3b82f6] to-[#14123A] bg-clip-text text-transparent">
                business growth
              </span>
            </h2>

            <div className="mt-5 space-y-4 text-[15px] leading-[1.7] text-[#475569] sm:text-base">
              <p>
                Your website is often the first impression customers have of
                your business. A professionally designed website helps build
                credibility, improve customer trust, and generate more business
                opportunities.
              </p>
              <p>
                At Vantage Business Centre, we create modern websites focused on
                performance, user experience, responsive design, and long-term
                business growth.
              </p>
              <p>
                Whether you need a business website, landing page, or scalable
                digital platform, our solutions are designed to support modern
                businesses in Vancouver.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
