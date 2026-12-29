import React, { useState } from 'react';
import { FiCheckCircle } from 'react-icons/fi';

const PACKAGE_OPTIONS = [
  'Landing Page — $99',
  'Starter Website — $299',
  'Business Website — $499',
  'Website Redesign — $699',
  'Online Store — $899',
  'Web App with Admin Panel — $999',
  'Not sure yet',
];

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  pkg: PACKAGE_OPTIONS[0],
  projectDetails: '',
};

const INPUT_CLASS =
  'mt-1.5 w-full rounded-lg border border-white/15 bg-white px-3.5 py-2.5 text-sm text-[#0b132b] outline-none transition-colors focus:border-[#60a5fa] focus:ring-2 focus:ring-[#60a5fa]/30';

export default function WebsiteDevConsultationSection() {
  const [formData, setFormData] = useState(EMPTY_FORM);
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
    setFormData(EMPTY_FORM);
    setSubmitted(false);
  };

  return (
    <section
      id="website-dev-consultation"
      aria-labelledby="website-dev-consultation-heading"
      className="scroll-mt-24 bg-transparent py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1f62d1]">
              START YOUR PROJECT
            </p>
            <h2
              id="website-dev-consultation-heading"
              className="mt-3 font-instrument text-4xl font-normal leading-[1.08] tracking-[-0.015em] text-[#0b132b] sm:text-[48px]"
            >
              Tell us about your website
            </h2>
            <p className="mt-5 max-w-[440px] text-[15px] leading-relaxed text-[#475569] sm:text-base">
              Share what you need and we will arrange a consultation.
            </p>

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
                254-515 West Pender Street, Vancouver
              </p>
            </div>
          </div>

          {/* Right Column - Dark Navy Form Card (Same design as Pricing page) */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#071836] p-6 shadow-xl sm:p-8 lg:p-9">
              {submitted ? (
                <div className="py-10 text-center">
                  <FiCheckCircle
                    className="mx-auto h-12 w-12 text-[#60a5fa]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 text-2xl font-bold text-white">
                    Consultation Request Received
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-[15px] leading-relaxed text-slate-300">
                    Thank you, {formData.name || 'there'}. Our web team will
                    review your project details and reach out shortly to
                    schedule your consultation.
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
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="web-consult-name"
                        className="block text-[13px] font-semibold text-slate-200"
                      >
                        Name
                      </label>
                      <input
                        id="web-consult-name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="web-consult-email"
                        className="block text-[13px] font-semibold text-slate-200"
                      >
                        Email
                      </label>
                      <input
                        id="web-consult-email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="web-consult-phone"
                        className="block text-[13px] font-semibold text-slate-200"
                      >
                        Phone
                      </label>
                      <input
                        id="web-consult-phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="web-consult-package"
                        className="block text-[13px] font-semibold text-slate-200"
                      >
                        Package
                      </label>
                      <select
                        id="web-consult-package"
                        name="pkg"
                        value={formData.pkg}
                        onChange={handleChange}
                        className={`${INPUT_CLASS} font-medium`}
                      >
                        {PACKAGE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="web-consult-details"
                      className="block text-[13px] font-semibold text-slate-200"
                    >
                      About your project
                    </label>
                    <textarea
                      id="web-consult-details"
                      name="projectDetails"
                      rows={4}
                      value={formData.projectDetails}
                      onChange={handleChange}
                      className={`${INPUT_CLASS} resize-y`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full cursor-pointer rounded-lg bg-[#1f62d1] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-[#2b6fe0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60a5fa]"
                  >
                    Request a Consultation
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
