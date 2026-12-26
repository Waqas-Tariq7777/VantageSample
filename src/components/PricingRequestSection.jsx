import React, { useState } from 'react';
import { FiCheck, FiCheckCircle } from 'react-icons/fi';

const TEAM_SIZES = [
  'Just me',
  '2 people',
  '3–4 people',
  '5–6 people',
  '6+ people',
];

const PLAN_OPTIONS = [
  'Not sure yet',
  'Business Address — $89/mo',
  'Flex Desk — $289/mo',
  'Resident Desk — $375/mo',
  'Single Flex Studio — $550/mo',
  'Single Dedicated Studio — $750/mo',
  'Team Dedicated Office — $750/mo',
  'Meeting Room — $35/hr',
];

const HIGHLIGHTS = [
  'Prompt response from our team',
  'No obligation to join',
  'Flexible monthly terms',
];

export default function PricingRequestSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    teamSize: 'Just me',
    plan: 'Not sure yet',
    moveInDate: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      teamSize: 'Just me',
      plan: 'Not sure yet',
      moveInDate: '',
    });
  };

  return (
    <section className="bg-transparent py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1f62d1]">
              GET YOUR PRICE
            </p>
            <h2 className="mt-3 font-instrument text-4xl font-normal leading-[1.08] tracking-[-0.015em] text-[#0b132b] sm:text-[48px]">
              Pricing built around your team
            </h2>
            <p className="mt-5 max-w-[440px] text-[15px] leading-relaxed text-[#475569] sm:text-base">
              Tell us how many people and when you want to start. We will
              confirm availability, your exact monthly price, and set up a tour.
            </p>

            <ul className="mt-7 space-y-3">
              {HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-[15px] text-[#0b132b]"
                >
                  <FiCheck
                    className="h-4 w-4 shrink-0 text-[#1f62d1]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9 space-y-1 text-[14px] text-[#475569]">
              <p>
                Prefer to talk?{' '}
                <a
                  href="tel:+12364687865"
                  className="font-semibold text-[#0b132b] underline underline-offset-4 transition-colors hover:text-[#1f62d1]"
                >
                  (236) 468 7865
                </a>
              </p>
              <p>
                <a
                  href="mailto:info@vantagebc.ca"
                  className="font-semibold text-[#0b132b] underline underline-offset-4 transition-colors hover:text-[#1f62d1]"
                >
                  info@vantagebc.ca
                </a>
              </p>
              <p className="pt-0.5 text-[#475569]">
                254-515 West Pender Street, Vancouver, BC V6B 6H5
              </p>
            </div>
          </div>

          {/* Right Column - Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#071836] p-6 shadow-xl sm:p-8 lg:p-9">
              {submitted ? (
                <div className="py-10 text-center">
                  <FiCheckCircle
                    className="mx-auto h-12 w-12 text-[#60a5fa]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 text-2xl font-bold text-white">
                    Request Received
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-[15px] leading-relaxed text-slate-300">
                    Thank you, {formData.name || 'there'}. Our team will review
                    your workspace requirements and reach out shortly to confirm
                    availability, pricing, and tour options.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                  >
                    Send Another Request
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="text-xl font-bold text-white sm:text-[22px]">
                    Request pricing &amp; a tour
                  </h3>

                  <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                      <div>
                        <label
                          htmlFor="pricing-req-name"
                          className="block text-[13px] font-semibold text-slate-200"
                        >
                          Name
                        </label>
                        <input
                          id="pricing-req-name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="mt-1.5 w-full rounded-lg border border-white/15 bg-white px-3.5 py-2.5 text-sm text-[#0b132b] outline-none transition-colors focus:border-[#60a5fa] focus:ring-2 focus:ring-[#60a5fa]/30"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="pricing-req-email"
                          className="block text-[13px] font-semibold text-slate-200"
                        >
                          Email
                        </label>
                        <input
                          id="pricing-req-email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="mt-1.5 w-full rounded-lg border border-white/15 bg-white px-3.5 py-2.5 text-sm text-[#0b132b] outline-none transition-colors focus:border-[#60a5fa] focus:ring-2 focus:ring-[#60a5fa]/30"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="pricing-req-phone"
                          className="block text-[13px] font-semibold text-slate-200"
                        >
                          Phone (optional)
                        </label>
                        <input
                          id="pricing-req-phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          className="mt-1.5 w-full rounded-lg border border-white/15 bg-white px-3.5 py-2.5 text-sm text-[#0b132b] outline-none transition-colors focus:border-[#60a5fa] focus:ring-2 focus:ring-[#60a5fa]/30"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="pricing-req-team-size"
                        className="block text-[13px] font-semibold text-slate-200"
                      >
                        Team size
                      </label>
                      <select
                        id="pricing-req-team-size"
                        name="teamSize"
                        value={formData.teamSize}
                        onChange={handleChange}
                        className="mt-1.5 w-full rounded-lg border border-white/15 bg-white px-3.5 py-2.5 text-sm font-medium text-[#0b132b] outline-none transition-colors focus:border-[#60a5fa] focus:ring-2 focus:ring-[#60a5fa]/30 sm:max-w-[200px]"
                      >
                        {TEAM_SIZES.map((size) => (
                          <option key={size} value={size}>
                            {size}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="pricing-req-plan"
                        className="block text-[13px] font-semibold text-slate-200"
                      >
                        Plan you are interested in
                      </label>
                      <select
                        id="pricing-req-plan"
                        name="plan"
                        value={formData.plan}
                        onChange={handleChange}
                        className="mt-1.5 w-full rounded-lg border border-white/15 bg-white px-3.5 py-2.5 text-sm font-medium text-[#0b132b] outline-none transition-colors focus:border-[#60a5fa] focus:ring-2 focus:ring-[#60a5fa]/30"
                      >
                        {PLAN_OPTIONS.map((plan) => (
                          <option key={plan} value={plan}>
                            {plan}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="pricing-req-date"
                        className="block text-[13px] font-semibold text-slate-200"
                      >
                        Preferred move-in date
                      </label>
                      <input
                        id="pricing-req-date"
                        name="moveInDate"
                        type="date"
                        value={formData.moveInDate}
                        onChange={handleChange}
                        className="mt-1.5 w-full rounded-lg border border-white/15 bg-white px-3.5 py-2.5 text-sm text-[#0b132b] outline-none transition-colors focus:border-[#60a5fa] focus:ring-2 focus:ring-[#60a5fa]/30"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-lg bg-[#1f62d1] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-[#2b6fe0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60a5fa]"
                    >
                      Get My Pricing
                    </button>

                    <p className="text-xs text-slate-300">
                      We only use your details to reply to this request.
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
