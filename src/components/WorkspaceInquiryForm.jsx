import React, { useState } from 'react';
import {
  FiArrowLeft,
  FiArrowRight,
  FiBriefcase,
  FiCheckCircle,
  FiChevronRight,
  FiMapPin,
  FiUsers,
} from 'react-icons/fi';

const TODAY_ISO = new Date().toISOString().split('T')[0];

const WORKSPACE_SOLUTIONS = {
  'Private Office': [
    'Vantage Flex Office — $550/month',
    'Vantage Studio Office — $750/month',
    'Vantage Team Office — $1,150/month',
    'Short-Term Private Office',
  ],
  Coworking: [
    'Vantage Flex Desk — $289/month',
    'Vantage Resident Desk — $375/month',
    'Coworking Day / Monthly Access',
    'Virtual Office & Meeting Rooms',
  ],
};

const FORM_STEPS = [
  {
    key: 'fullName',
    label: 'Full Name',
    placeholder: 'Enter your full name',
    type: 'text',
  },
  {
    key: 'email',
    label: 'Email Address',
    placeholder: 'Enter your email address',
    type: 'email',
  },
  {
    key: 'phone',
    label: 'Phone Number',
    placeholder: 'Enter your phone number',
    type: 'tel',
  },
  {
    key: 'businessName',
    label: 'Business Name',
    placeholder: 'Enter your business name',
    type: 'text',
  },
  {
    key: 'solution',
    label: 'Interested Workspace Solution',
    placeholder: 'Select a workspace solution',
    type: 'select',
  },
  {
    key: 'moveInDate',
    label: 'Preferred Move-in Date',
    placeholder: 'Select your preferred move-in date',
    type: 'date',
  },
];

/**
 * Reusable multi-step workspace inquiry form used in both the Hero quick search
 * box and the Location section's "Reserve Office" modal.
 * When `initialWorkspaceType` is provided, skips the workspace-type selection step.
 * When `selectedLocation` is provided, displays a pre-populated Selected Location field.
 */
export default function WorkspaceInquiryForm({
  initialWorkspaceType = '',
  initialSolution = '',
  selectedLocation = '',
  onSuccessDone,
}) {
  const defaultSolution =
    initialSolution ||
    (initialWorkspaceType
      ? WORKSPACE_SOLUTIONS[initialWorkspaceType]?.[0] || ''
      : '');
  const skipTypeStep = Boolean(initialWorkspaceType);
  const [workspaceType, setWorkspaceType] = useState(initialWorkspaceType);
  const [stepIndex, setStepIndex] = useState(skipTypeStep ? 0 : -1);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    businessName: '',
    solution: defaultSolution,
    moveInDate: '',
  });

  const totalFormSteps = FORM_STEPS.length;
  const currentStep =
    stepIndex >= 0 && stepIndex < totalFormSteps ? FORM_STEPS[stepIndex] : null;
  const progressPercent =
    stepIndex < 0
      ? 0
      : stepIndex >= totalFormSteps
        ? 100
        : Math.round(((stepIndex + 1) / totalFormSteps) * 100);

  const handleSelectWorkspace = (type) => {
    setWorkspaceType(type);
    setFormData((prev) => ({
      ...prev,
      solution: WORKSPACE_SOLUTIONS[type][0],
    }));
    setError('');
    setStepIndex(0);
  };

  const validateCurrentStep = () => {
    if (!currentStep) return true;
    const value = formData[currentStep.key].trim();

    if (!value) {
      setError(`Please enter or select your ${currentStep.label.toLowerCase()}.`);
      return false;
    }

    if (currentStep.key === 'fullName' && value.length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return false;
    }

    if (
      currentStep.key === 'email' &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    ) {
      setError('Please enter a valid email address.');
      return false;
    }

    if (currentStep.key === 'phone' && value.replace(/\D/g, '').length < 7) {
      setError('Please enter a valid phone number (at least 7 digits).');
      return false;
    }

    setError('');
    return true;
  };

  const handleNext = () => {
    if (!validateCurrentStep()) return;
    setStepIndex((prev) => prev + 1);
  };

  const handleBack = () => {
    setError('');
    if (skipTypeStep && stepIndex <= 0) return;
    setStepIndex((prev) => (prev <= 0 ? -1 : prev - 1));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validateCurrentStep()) return;
    setStepIndex(totalFormSteps);
  };

  const handleReset = () => {
    setWorkspaceType(initialWorkspaceType);
    setStepIndex(skipTypeStep ? 0 : -1);
    setError('');
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      businessName: '',
      solution: defaultSolution,
      moveInDate: '',
    });
  };

  if (stepIndex === -1) {
    return (
      <div>
        <h2 className="font-instrument text-[34px] font-normal leading-[1.1] tracking-tight text-slate-900">
          Discover a smarter way to{' '}
          <span className="italic text-[#1d5ec4]">work</span>
        </h2>
        <p className="mt-2.5 text-[13.5px] leading-relaxed text-slate-600">
          From freelancers to growing teams, explore workspace solutions built
          for the way you work today, and tomorrow.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3.5">
          <button
            type="button"
            onClick={() => handleSelectWorkspace('Private Office')}
            className={`group flex flex-col items-center justify-center gap-2.5 rounded-xl border p-5 text-center transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f62d1] ${
              workspaceType === 'Private Office'
                ? 'border-[#1f62d1] bg-[#eef4ff]'
                : 'border-slate-200 bg-white hover:border-[#1f62d1]/60 hover:bg-[#f5f9ff]'
            }`}
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#eaf3ff] text-[#1f62d1] transition-colors group-hover:bg-[#1f62d1] group-hover:text-white">
              <FiBriefcase className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-[14px] font-semibold text-slate-900">
              Private Office
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectWorkspace('Coworking')}
            className={`group flex flex-col items-center justify-center gap-2.5 rounded-xl border p-5 text-center transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f62d1] ${
              workspaceType === 'Coworking'
                ? 'border-[#1f62d1] bg-[#eef4ff]'
                : 'border-slate-200 bg-white hover:border-[#1f62d1]/60 hover:bg-[#f5f9ff]'
            }`}
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#eaf3ff] text-[#1f62d1] transition-colors group-hover:bg-[#1f62d1] group-hover:text-white">
              <FiUsers className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-[14px] font-semibold text-slate-900">
              Coworking
            </span>
          </button>
        </div>
      </div>
    );
  }

  if (currentStep) {
    return (
      <form onSubmit={handleSubmit} noValidate>
        {/* Header & Progress Bar */}
        <div className="flex items-center justify-between text-[12px] font-semibold text-slate-500">
          <span className="rounded-full bg-[#eaf3ff] px-2.5 py-0.5 text-[#1d5ec4]">
            {workspaceType}
          </span>
          <span>
            Step {stepIndex + 1} of {totalFormSteps}
          </span>
        </div>

        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-[#1f62d1] transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Auto-Populated Selected Location Field (when reserving from a Location card) */}
        {selectedLocation && (
          <div className="mt-5">
            <label
              htmlFor="reserve-selected-location"
              className="block text-[12.5px] font-semibold uppercase tracking-wider text-slate-500"
            >
              Selected Location
            </label>
            <div className="mt-1.5 flex items-center gap-2 rounded-lg border border-[#1f62d1]/30 bg-[#eff6ff] px-3.5 py-2.5 text-[13.5px] font-medium text-[#1d5ec4]">
              <FiMapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <input
                id="reserve-selected-location"
                type="text"
                readOnly
                value={selectedLocation}
                className="w-full bg-transparent text-[#1d5ec4] focus:outline-none"
              />
            </div>
          </div>
        )}

        {/* Active Step Field */}
        <div key={currentStep.key} className="mt-5">
          <label
            htmlFor={`inquiry-field-${currentStep.key}`}
            className="block text-[15px] font-semibold text-slate-900"
          >
            {currentStep.label}
          </label>

          {currentStep.type === 'select' ? (
            <select
              id={`inquiry-field-${currentStep.key}`}
              value={formData.solution}
              onChange={(e) => {
                setFormData((prev) => ({
                  ...prev,
                  solution: e.target.value,
                }));
                setError('');
              }}
              className="mt-2.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-3 text-[14px] text-slate-900 transition-colors focus:border-[#1f62d1] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1f62d1]/20"
            >
              {(WORKSPACE_SOLUTIONS[workspaceType] || []).map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          ) : (
            <input
              id={`inquiry-field-${currentStep.key}`}
              type={currentStep.type}
              min={currentStep.type === 'date' ? TODAY_ISO : undefined}
              placeholder={currentStep.placeholder}
              value={formData[currentStep.key]}
              onChange={(e) => {
                setFormData((prev) => ({
                  ...prev,
                  [currentStep.key]: e.target.value,
                }));
                setError('');
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && stepIndex < totalFormSteps - 1) {
                  e.preventDefault();
                  handleNext();
                }
              }}
              autoFocus
              className="mt-2.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-3 text-[14px] text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#1f62d1] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1f62d1]/20"
            />
          )}

          {error && (
            <p role="alert" className="mt-2 text-[12.5px] font-medium text-red-600">
              {error}
            </p>
          )}
        </div>

        {/* Step Navigation Buttons */}
        <div className="mt-6 flex items-center justify-between gap-3">
          {!(skipTypeStep && stepIndex === 0) ? (
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2.5 text-[13.5px] font-semibold text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
            >
              <FiArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back</span>
            </button>
          ) : (
            <span />
          )}

          {stepIndex < totalFormSteps - 1 ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1f62d1] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-sm transition-colors hover:bg-[#184fa9]"
            >
              <span>Continue</span>
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1f62d1] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-sm transition-colors hover:bg-[#184fa9]"
            >
              <span>Submit Inquiry</span>
              <FiChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </form>
    );
  }

  return (
    <div className="py-4 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
        <FiCheckCircle className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="mt-4 text-[19px] font-bold text-slate-900">
        Inquiry Submitted Successfully
      </h3>
      <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">
        Thank you,{' '}
        <span className="font-semibold text-slate-900">{formData.fullName}</span>
        . Your{' '}
        <span className="font-semibold text-[#1d5ec4]">{formData.solution}</span>{' '}
        inquiry
        {selectedLocation ? (
          <>
            {' '}
            for{' '}
            <span className="font-semibold text-slate-900">
              {selectedLocation}
            </span>
          </>
        ) : null}{' '}
        has been received. Our Downtown Vancouver team will contact you shortly.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-5 py-2.5 text-[13.5px] font-semibold text-slate-700 transition-colors hover:bg-slate-50"
        >
          <span>Start Another Inquiry</span>
        </button>
        {onSuccessDone && (
          <button
            type="button"
            onClick={onSuccessDone}
            className="inline-flex items-center rounded-lg bg-[#1f62d1] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#184fa9]"
          >
            Done
          </button>
        )}
      </div>
    </div>
  );
}
