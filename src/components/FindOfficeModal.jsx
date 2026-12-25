import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiArrowRight,
  FiCheck,
  FiChevronRight,
  FiInfo,
  FiRotateCcw,
  FiX,
} from 'react-icons/fi';
import { FINDER_STEPS, getRecommendedWorkspaces } from '../data/officeFinder';

const INITIAL_ANSWERS = {
  workspaceType: '',
  teamSize: '',
  budget: '',
  startDate: '',
};

/**
 * Single-view "Find the Right Workspace" modal launched from the Navbar and
 * What We Offer section. Displays Steps 1–4 simultaneously inside one dialog box,
 * and upon submission shows all matching workspace recommendation cards with
 * Explore and Book Now buttons directly inside the same dialog.
 */
export default function FindOfficeModal({ isOpen, onClose }) {
  const [answers, setAnswers] = useState(INITIAL_ANSWERS);
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Lock body scroll & handle Escape key when modal is open
  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSelectOption = (stepId, optionId) => {
    setAnswers((prev) => ({
      ...prev,
      [stepId]: optionId,
    }));
    setErrors((prev) => {
      if (!prev[stepId]) return prev;
      const next = { ...prev };
      delete next[stepId];
      return next;
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};

    FINDER_STEPS.forEach((step) => {
      if (!answers[step.id]) {
        nextErrors[step.id] = 'Please select an option.';
      }
    });

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setAnswers(INITIAL_ANSWERS);
    setErrors({});
    setIsSubmitted(false);
  };

  const { matches, isFallback } = isSubmitted
    ? getRecommendedWorkspaces(answers)
    : { matches: [], isFallback: false };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="find-office-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-5"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/65 backdrop-blur-xs transition-opacity"
      />

      {/* Spacious Single Dialog Box */}
      <div className="relative z-10 flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-[0_28px_80px_rgba(15,23,42,0.35)] sm:max-h-[88vh]">
        {/* Modal Header */}
        <div className="border-b border-slate-200/80 bg-slate-50/70 px-5 py-4 sm:px-8 sm:py-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2
                id="find-office-modal-title"
                className="font-instrument text-2xl font-normal tracking-tight text-slate-900 sm:text-3xl"
              >
                {isSubmitted ? (
                  <>
                    Matching Workspaces for{' '}
                    <span className="italic text-[#1d5ec4]">Your Business</span>
                  </>
                ) : (
                  <>
                    Find the Right Workspace for{' '}
                    <span className="italic text-[#1d5ec4]">Your Business</span>
                  </>
                )}
              </h2>
              <p className="mt-1 text-[13px] text-slate-600 sm:text-[14px]">
                {isSubmitted
                  ? 'Explore the Vantage Business Centre spaces tailored to your requirements.'
                  : 'Complete the four steps below to view matching workspace options immediately.'}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close workspace finder"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
            >
              <FiX className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Form View (Steps 1–4 Together) */}
        {!isSubmitted ? (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-1 flex-col overflow-hidden"
          >
            <div className="flex-1 space-y-7 overflow-y-auto px-5 py-6 sm:px-8 sm:py-7">
              {FINDER_STEPS.map((step, index) => (
                <fieldset key={step.id} className="space-y-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <legend className="text-[16px] font-bold text-slate-900 sm:text-[17px]">
                      <span className="mr-2 text-[#1d5ec4]">
                        Step {index + 1}.
                      </span>
                      {step.title}
                    </legend>
                    {errors[step.id] && (
                      <span
                        role="alert"
                        className="text-[12.5px] font-medium text-red-600"
                      >
                        {errors[step.id]}
                      </span>
                    )}
                  </div>

                  <div
                    className={`grid gap-2.5 ${
                      step.id === 'workspaceType'
                        ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3'
                        : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-4'
                    }`}
                  >
                    {step.options.map((option) => {
                      const OptionIcon = option.icon;
                      const isSelected = answers[step.id] === option.id;

                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => handleSelectOption(step.id, option.id)}
                          aria-pressed={isSelected}
                          className={`group flex items-center justify-between gap-2.5 rounded-xl border p-3.5 text-left transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f62d1] ${
                            isSelected
                              ? 'border-[#1f62d1] bg-[#eef4ff] shadow-xs'
                              : 'border-slate-200 bg-white hover:border-[#1f62d1]/50 hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            {OptionIcon && (
                              <span
                                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                                  isSelected
                                    ? 'bg-[#1f62d1] text-white'
                                    : 'bg-[#eaf3ff] text-[#1f62d1] group-hover:bg-[#1f62d1] group-hover:text-white'
                                }`}
                              >
                                <OptionIcon
                                  className="h-4 w-4"
                                  aria-hidden="true"
                                />
                              </span>
                            )}
                            <span
                              className={`text-[13.5px] font-semibold ${
                                isSelected ? 'text-[#1d5ec4]' : 'text-slate-800'
                              }`}
                            >
                              {option.label}
                            </span>
                          </div>

                          <span
                            className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                              isSelected
                                ? 'border-[#1f62d1] bg-[#1f62d1] text-white'
                                : 'border-slate-300 bg-white'
                            }`}
                          >
                            {isSelected && (
                              <FiCheck className="h-3 w-3" aria-hidden="true" />
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              ))}
            </div>

            {/* Bottom Submit Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 bg-slate-50/70 px-5 py-4 sm:px-8">
              <p className="text-[12.5px] text-slate-500">
                {Object.keys(errors).length > 0 ? (
                  <span className="font-medium text-red-600">
                    Please complete all four steps before submitting.
                  </span>
                ) : (
                  'Select one option in each step, then submit.'
                )}
              </p>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1f62d1] px-7 py-2.5 text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-[#184fa9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f62d1] focus-visible:ring-offset-2"
              >
                <span>Submit</span>
                <FiChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        ) : (
          /* Matching Workspace Results Inside the Same Dialog Box */
          <div className="flex flex-1 flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-8">
              <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                <p className="text-[13.5px] font-medium text-slate-600">
                  Showing{' '}
                  <span className="font-bold text-slate-900">
                    {matches.length}
                  </span>{' '}
                  recommended workspace{matches.length === 1 ? '' : 's'} at
                  Vantage Business Centre
                </p>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-[13px] font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#1d5ec4]"
                >
                  <FiRotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Edit Preferences</span>
                </button>
              </div>

              {isFallback && (
                <div className="mt-4 flex flex-col items-start justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/80 p-4 text-[13px] text-amber-900 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-2.5">
                    <FiInfo
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                      aria-hidden="true"
                    />
                    <span>
                      No single plan matched every filter exactly. Here are the
                      closest suitable Vantage options, or contact our team for
                      a custom setup.
                    </span>
                  </div>
                  <Link
                    to="/contact"
                    onClick={onClose}
                    className="shrink-0 font-semibold text-[#1d5ec4] underline hover:text-[#184fa9]"
                  >
                    Contact Vantage
                  </Link>
                </div>
              )}

              <div className="mt-5 space-y-4">
                {matches.map((service, idx) => (
                  <article
                    key={service.id}
                    className={`overflow-hidden rounded-xl border transition-all duration-200 hover:shadow-md ${
                      idx === 0
                        ? 'border-[#1f62d1] bg-[#f8fbff] shadow-sm'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-12">
                      {/* Workspace Photo */}
                      <div className="relative h-44 md:col-span-4 md:h-auto">
                        <img
                          src={service.image}
                          alt={service.imageAlt}
                          className="h-full w-full object-cover"
                        />
                        {idx === 0 && (
                          <span className="absolute left-3 top-3 rounded-full bg-[#1f62d1] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white shadow-xs">
                            Best Match
                          </span>
                        )}
                      </div>

                      {/* Workspace Details, Features & CTAs */}
                      <div className="flex flex-col justify-between p-5 md:col-span-8">
                        <div>
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h3 className="text-[18px] font-bold text-slate-900">
                              {service.name}
                            </h3>
                            <span className="text-[14px] font-bold text-[#1d5ec4]">
                              {service.priceText || 'Contact for Pricing'}
                            </span>
                          </div>

                          <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">
                            {service.description}
                          </p>

                          <ul className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                            {service.benefits.map((benefit) => (
                              <li
                                key={benefit}
                                className="flex items-start gap-2 text-[12.5px] text-slate-700"
                              >
                                <FiCheck
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1f62d1]"
                                  aria-hidden="true"
                                />
                                <span>{benefit}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-200/70 pt-4">
                          <Link
                            to={service.to}
                            onClick={onClose}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#1f62d1]/40 bg-white px-4 py-2 text-[13px] font-semibold text-[#1d5ec4] transition-colors hover:bg-[#eaf3ff]"
                          >
                            <span>Explore</span>
                            <FiArrowRight
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </Link>

                          <Link
                            to="/book-a-tour"
                            onClick={onClose}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#1f62d1] px-5 py-2 text-[13px] font-semibold text-white shadow-xs transition-colors hover:bg-[#184fa9]"
                          >
                            <span>Book Now</span>
                            <FiChevronRight
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
