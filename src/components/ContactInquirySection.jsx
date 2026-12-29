import React, { useState } from 'react';
import {
  FiArrowRight,
  FiBriefcase,
  FiCalendar,
  FiCheckCircle,
  FiFileText,
  FiLayers,
  FiMail,
  FiMessageSquare,
  FiPhone,
  FiSend,
  FiUser,
} from 'react-icons/fi';
import contactOfficeImg from '../assets/abigail-j-skaar-HETxHGASLMc-unsplash.jpg';

const EMPTY_FORM = {
  fullName: '',
  email: '',
  phone: '',
  businessName: '',
  workspaceSolution: '',
  moveInDate: '',
  notes: '',
};

const INPUT_CLASS =
  'w-full rounded-xl border border-slate-200/90 bg-[#f8faff] py-3 pl-10 pr-4 text-sm text-[#0b132b] outline-none transition-all duration-150 hover:border-[#1f62d1]/40 focus:border-[#1f62d1] focus:bg-white focus:ring-3 focus:ring-[#1f62d1]/15';

export default function ContactInquirySection() {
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
      aria-labelledby="contact-inquiry-heading"
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#f8faff] to-white py-12 sm:py-16"
    >
      {/* Subtle Decorative Blue Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-16 h-72 w-72 rounded-full bg-[#1f62d1]/6 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 bottom-12 h-80 w-80 rounded-full bg-[#60a5fa]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-stretch lg:gap-10">
          {/* Left Column: Visual, Content & Direct Contact Cards */}
          <div className="flex h-full flex-col justify-between">
            <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#1f62d1]/20 bg-[#eef4ff] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#1f62d1]">
              <FiMessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
              <span>PROFESSIONAL WORKSPACE SUPPORT</span>
            </div>

            <h2
              id="contact-inquiry-heading"
              className="font-instrument mt-3 text-4xl font-normal leading-[1.08] tracking-[-0.015em] text-[#0b132b] sm:text-[42px]"
            >
              Let&apos;s Find the Right Workspace for Your Business
            </h2>

            <div className="mt-4 space-y-2.5 text-[14.5px] leading-[1.65] text-[#475569] sm:text-[15px]">
              <p>
                At Vantage Business Centre, we provide flexible workspace
                solutions designed for entrepreneurs, startups, remote
                professionals, consultants, and growing businesses.
              </p>
              <p>
                Our team is available to answer your questions, discuss
                workspace availability, and help you choose the right office
                solution for your business needs.
              </p>
            </div>

            {/* Framed Workspace Visual */}
            <div className="relative mt-5 h-48 overflow-hidden rounded-2xl border border-[#1f62d1]/15 shadow-sm">
              <img
                src={contactOfficeImg}
                alt="Vantage Business Centre workspace in Downtown Vancouver"
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0b132b]/80 via-[#0b132b]/25 to-transparent"
              />
              <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2 text-white">
                <div>
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#93c5fd]">
                    DOWNTOWN VANCOUVER
                  </p>
                  <p className="text-[13.5px] font-semibold">
                    Steps from Waterfront Station
                  </p>
                </div>
                <a
                  href="#contact-inquiry-form"
                  className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#1f62d1] px-3 py-1.5 text-[11.5px] font-bold text-white transition-colors hover:bg-[#184fa9]"
                >
                  <span>Book Tour</span>
                  <FiArrowRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
            </div>

            {/* Send an Inquiry Highlight Strip */}
            <div className="mt-4 rounded-2xl border border-[#1f62d1]/15 bg-gradient-to-r from-[#eef4ff] to-[#f4f7fc] p-4 sm:p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1f62d1]">
                SEND AN INQUIRY
              </p>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#475569]">
                Whether you are interested in coworking, private offices,
                meeting rooms, or virtual office solutions, our team will help
                you explore the best workspace options for your business.
              </p>
              <a
                href="#contact-inquiry-form"
                className="mt-2.5 inline-flex items-center gap-1.5 text-[14px] font-bold text-[#1f62d1] transition-colors hover:text-[#184fa9]"
              >
                <span>Get Pricing, Availability or Book a Tour</span>
                <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column - Modern Inquiry Form Card */}
          <div className="flex h-full flex-col">
            <div
              id="contact-inquiry-form"
              className="flex h-full scroll-mt-24 flex-col overflow-hidden rounded-3xl border border-[#1f62d1]/20 bg-white shadow-[0_20px_50px_rgba(11,19,43,0.08)]"
            >
              {/* Navy-to-Royal-Blue Top Header Strip */}
              <div className="bg-gradient-to-r from-[#0b132b] via-[#132859] to-[#1f62d1] px-6 py-5 text-white sm:px-8">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#93c5fd]">
                  WORKSPACE INQUIRY FORM
                </p>
                <h3 className="mt-1 text-xl font-bold text-white sm:text-[22px]">
                  Request pricing, availability, or a private tour
                </h3>
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-8">
                {submitted ? (
                  <div className="my-auto py-12 text-center">
                    <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eef4ff] text-[#1f62d1]">
                      <FiCheckCircle className="h-8 w-8" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-2xl font-bold text-[#0b132b]">
                      Thank You for Your Inquiry
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-[15px] leading-relaxed text-[#475569]">
                      We have received your message and a member of the Vantage
                      Business Centre team will get back to you shortly.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-6 inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0b132b] transition-colors hover:bg-slate-50"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="flex flex-1 flex-col justify-between space-y-4"
                  >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-full-name"
                          className="block text-[13px] font-bold text-[#0b132b]"
                        >
                          Full Name
                        </label>
                        <div className="relative mt-1.5">
                          <FiUser
                            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1f62d1]"
                            aria-hidden="true"
                          />
                          <input
                            id="contact-full-name"
                            name="fullName"
                            type="text"
                            required
                            value={formData.fullName}
                            onChange={handleChange}
                            className={INPUT_CLASS}
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-[13px] font-bold text-[#0b132b]"
                        >
                          Email Address
                        </label>
                        <div className="relative mt-1.5">
                          <FiMail
                            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1f62d1]"
                            aria-hidden="true"
                          />
                          <input
                            id="contact-email"
                            name="email"
                            type="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            className={INPUT_CLASS}
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-[13px] font-bold text-[#0b132b]"
                        >
                          Phone Number
                        </label>
                        <div className="relative mt-1.5">
                          <FiPhone
                            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1f62d1]"
                            aria-hidden="true"
                          />
                          <input
                            id="contact-phone"
                            name="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={handleChange}
                            className={INPUT_CLASS}
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-business-name"
                          className="block text-[13px] font-bold text-[#0b132b]"
                        >
                          Business Name
                        </label>
                        <div className="relative mt-1.5">
                          <FiBriefcase
                            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1f62d1]"
                            aria-hidden="true"
                          />
                          <input
                            id="contact-business-name"
                            name="businessName"
                            type="text"
                            value={formData.businessName}
                            onChange={handleChange}
                            className={INPUT_CLASS}
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-workspace-solution"
                          className="block text-[13px] font-bold text-[#0b132b]"
                        >
                          Interested Workspace Solution
                        </label>
                        <div className="relative mt-1.5">
                          <FiLayers
                            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1f62d1]"
                            aria-hidden="true"
                          />
                          <input
                            id="contact-workspace-solution"
                            name="workspaceSolution"
                            type="text"
                            value={formData.workspaceSolution}
                            onChange={handleChange}
                            className={INPUT_CLASS}
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-move-in-date"
                          className="block text-[13px] font-bold text-[#0b132b]"
                        >
                          Preferred Move-In Date
                        </label>
                        <div className="relative mt-1.5">
                          <FiCalendar
                            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1f62d1]"
                            aria-hidden="true"
                          />
                          <input
                            id="contact-move-in-date"
                            name="moveInDate"
                            type="text"
                            onFocus={(e) => {
                              e.target.type = 'date';
                            }}
                            onBlur={(e) => {
                              if (!e.target.value) e.target.type = 'text';
                            }}
                            value={formData.moveInDate}
                            onChange={handleChange}
                            className={INPUT_CLASS}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col">
                      <label
                        htmlFor="contact-notes"
                        className="block text-[13px] font-bold text-[#0b132b]"
                      >
                        Additional Notes
                      </label>
                      <div className="relative mt-1.5 flex-1">
                        <FiFileText
                          className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#1f62d1]"
                          aria-hidden="true"
                        />
                        <textarea
                          id="contact-notes"
                          name="notes"
                          rows={4}
                          placeholder="Please describe your business, workspace requirements, preferred office size, number of team members, expected move-in date, and any other information that may help us recommend the most suitable workspace solution."
                          value={formData.notes}
                          onChange={handleChange}
                          className={`${INPUT_CLASS} h-full min-h-[120px] resize-y`}
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1f62d1] to-[#184fa9] px-6 py-3.5 text-[15px] font-bold text-white shadow-md shadow-[#1f62d1]/20 transition-all duration-200 hover:-translate-y-0.5 hover:from-[#184fa9] hover:to-[#0b132b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f62d1]"
                    >
                      <span>Send Inquiry</span>
                      <FiSend className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
