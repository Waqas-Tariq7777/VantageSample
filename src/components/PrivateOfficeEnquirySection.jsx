import React, { useState } from 'react';

const PROFESSIONS = [
  'Lawyer or legal professional',
  'Accountant or bookkeeper',
  'Financial advisor',
  'Non-profit, charity or NGO',
  'Company based outside Canada',
  'Mining or exploration company',
  'Consultant or other professional',
  'Something else',
];

const TEAM_SIZES = [
  'Just me',
  '2 people',
  '3 people',
  '4 people',
  'No one on site yet (virtual office)',
];

const EMPTY = {
  name: '',
  email: '',
  profession: PROFESSIONS[0],
  teamSize: TEAM_SIZES[0],
};

const FIELD =
  'w-full rounded-[10px] border border-solid border-white/15 bg-white px-3.5 py-3 text-base font-normal text-[#0B1F3F] focus:border-[#60a5fa] focus:outline-none focus:ring-2 focus:ring-[#60a5fa]/30';

/**
 * Private Office enquiry section with transparent outer background and
 * a dark blue form card, matching the site's light/blue aesthetic.
 */
export default function PrivateOfficeEnquirySection({ endpoint }) {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const update = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
    if (status !== 'idle') setStatus('idle');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!endpoint) {
      setForm(EMPTY);
      setStatus('sent');
      return;
    }
    setStatus('sending');
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error(`Request failed: ${response.status}`);
      setForm(EMPTY);
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section
      id="enquire"
      aria-labelledby="private-office-enquire-heading"
      className="scroll-mt-24 bg-transparent text-[#0B1F3F]"
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-12 px-5 py-16 sm:px-8 lg:flex-row lg:items-start lg:py-[88px]">
        {/* Left Column */}
        <div className="min-w-0 flex-1">
          <p className="mb-3 text-[13px] font-extrabold tracking-[.14em] text-[#1f62d1]">
            BOOK A PRIVATE TOUR
          </p>
          <h2
            id="private-office-enquire-heading"
            className="font-instrument mb-3.5 text-3xl font-normal leading-[1.14] tracking-[-.01em] text-[#0B1F3F] sm:text-[42px]"
          >
            Tell us what you do. We&apos;ll show you the right office.
          </h2>
          <p className="mb-6 text-lg leading-relaxed text-[#45526A]">
            Share your profession and team size, and we will suggest an office
            and package, confirm availability and arrange a tour.
          </p>
          <address className="not-italic leading-[1.8] text-[#45526A]">
            Prefer to talk?{' '}
            <a
              href="tel:+12364687865"
              className="font-extrabold text-[#0B1F3F] underline underline-offset-4 transition-colors hover:text-[#1f62d1]"
            >
              (236) 468 7865
            </a>
            <br />
            <a
              href="mailto:info@vantagebc.ca"
              className="font-extrabold text-[#0B1F3F] underline underline-offset-4 transition-colors hover:text-[#1f62d1]"
            >
              info@vantagebc.ca
            </a>
            <br />
            254-515 West Pender Street, Vancouver, BC V6B 6H5
          </address>
        </div>

        {/* Right Column - Blue Form Card */}
        <form
          onSubmit={handleSubmit}
          className="flex min-w-0 flex-1 flex-col gap-3.5 rounded-[22px] bg-[#0B1F3F] p-6 text-white shadow-xl sm:p-8"
        >
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5 text-sm font-bold text-slate-100">
              Name
              <input
                className={FIELD}
                type="text"
                name="name"
                autoComplete="name"
                required
                value={form.name}
                onChange={update}
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-bold text-slate-100">
              Email
              <input
                className={FIELD}
                type="email"
                name="email"
                autoComplete="email"
                required
                value={form.email}
                onChange={update}
              />
            </label>
          </div>
          <label className="flex flex-col gap-1.5 text-sm font-bold text-slate-100">
            Your profession or organization
            <select
              className={FIELD}
              name="profession"
              value={form.profession}
              onChange={update}
            >
              {PROFESSIONS.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-bold text-slate-100">
            How many people?
            <select
              className={FIELD}
              name="teamSize"
              value={form.teamSize}
              onChange={update}
            >
              {TEAM_SIZES.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <button
            type="submit"
            disabled={status === 'sending'}
            className="mt-1 cursor-pointer rounded-xl border-0 bg-[#1E5FD8] p-4 text-[17px] font-extrabold text-white transition-colors hover:bg-[#2a6fe8] disabled:cursor-wait disabled:opacity-60"
          >
            {status === 'sending' ? 'Sending…' : 'Book My Private Tour'}
          </button>
          <p role="status" className="m-0 min-h-6 text-[15px] font-bold">
            {status === 'sent' && (
              <span className="text-[#86efac]">
                Thank you. We have received your request.
              </span>
            )}
            {status === 'error' && (
              <span className="text-[#fca5a5]">
                Your request was not sent. Please call (236) 468 7865 or email
                info@vantagebc.ca.
              </span>
            )}
          </p>
        </form>
      </div>
    </section>
  );
}
