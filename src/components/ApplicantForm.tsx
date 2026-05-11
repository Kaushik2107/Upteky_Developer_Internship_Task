import { FormEvent, useMemo, useState } from 'react';
import { CircleAlert, Plus, X } from 'lucide-react';
import { statusOptions } from '../data';
import type { Applicant, Status } from '../types';

interface ApplicantFormProps {
  onClose: () => void;
  onSubmit: (applicant: Applicant) => void;
}

interface FormValues {
  name: string;
  email: string;
  college: string;
  skills: string;
  status: Status;
  phone: string;
  location: string;
  experience: string;
  summary: string;
  github: string;
  portfolio: string;
}

const initialValues: FormValues = {
  name: '',
  email: '',
  college: '',
  skills: '',
  status: 'Applied',
  phone: '',
  location: '',
  experience: '',
  summary: '',
  github: '',
  portfolio: '',
};

export function ApplicantForm({ onClose, onSubmit }: ApplicantFormProps) {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [submitted, setSubmitted] = useState(false);

  const parsedSkills = useMemo(
    () =>
      values.skills
        .split(',')
        .map((skill) => skill.trim())
        .filter(Boolean),
    [values.skills],
  );

  const errors = useMemo(() => {
    const nextErrors: Partial<Record<keyof FormValues, string>> = {};

    if (values.name.trim().length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }

    if (!/\S+@\S+\.\S+/.test(values.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (values.college.trim().length < 2) {
      nextErrors.college = 'College name is required.';
    }

    if (parsedSkills.length < 2) {
      nextErrors.skills = 'Add at least two skills separated by commas.';
    }

    if (values.phone.trim() && values.phone.trim().length < 7) {
      nextErrors.phone = 'Phone number looks too short.';
    }

    if (values.github.trim() && !isLikelyUrl(values.github)) {
      nextErrors.github = 'Enter a valid URL.';
    }

    if (values.portfolio.trim() && !isLikelyUrl(values.portfolio)) {
      nextErrors.portfolio = 'Enter a valid URL.';
    }

    return nextErrors;
  }, [parsedSkills.length, values]);

  const hasErrors = Object.keys(errors).length > 0;

  function updateField<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((current) => ({
      ...current,
      [key]: value,
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);

    if (hasErrors) {
      return;
    }

    onSubmit({
      id: `manual-${Date.now()}`,
      name: values.name.trim(),
      email: values.email.trim(),
      college: values.college.trim(),
      skills: parsedSkills,
      status: values.status,
      phone: values.phone.trim() || 'Not provided',
      location: values.location.trim() || 'Remote',
      appliedDate: new Date().toISOString(),
      avatar: '',
      summary: values.summary.trim() || 'New candidate added by the recruiter.',
      experience: values.experience.trim() || 'Experience details pending review.',
      source: 'Manual',
      rating: 4.1,
      github: values.github.trim() || undefined,
      portfolio: values.portfolio.trim() || undefined,
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end bg-zinc-950/50 p-0 backdrop-blur-sm sm:items-center sm:p-4">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-applicant-title"
        className="mx-auto max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-lg border border-zinc-200 bg-white shadow-soft dark:border-zinc-800 dark:bg-zinc-900 sm:rounded-lg"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-zinc-200 bg-white px-5 py-4 dark:border-zinc-800 dark:bg-zinc-900">
          <div>
            <h2 id="add-applicant-title" className="text-lg font-bold">
              Add applicant
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">Validated candidate intake form</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 transition hover:bg-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
            aria-label="Close form"
            title="Close form"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {submitted && hasErrors ? (
          <div className="mx-5 mt-5 flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200">
            <CircleAlert className="mt-0.5 h-4 w-4" aria-hidden="true" />
            Please fix the highlighted fields before adding this applicant.
          </div>
        ) : null}

        <form className="grid gap-4 p-5 sm:grid-cols-2" onSubmit={handleSubmit} noValidate>
          <TextField
            label="Full name"
            value={values.name}
            error={submitted ? errors.name : ''}
            onChange={(value) => updateField('name', value)}
          />
          <TextField
            label="Email"
            type="email"
            value={values.email}
            error={submitted ? errors.email : ''}
            onChange={(value) => updateField('email', value)}
          />
          <TextField
            label="College name"
            value={values.college}
            error={submitted ? errors.college : ''}
            onChange={(value) => updateField('college', value)}
          />
          <TextField
            label="Phone"
            value={values.phone}
            error={submitted ? errors.phone : ''}
            onChange={(value) => updateField('phone', value)}
          />
          <TextField
            label="Location"
            value={values.location}
            onChange={(value) => updateField('location', value)}
          />
          <label className="block">
            <span className="text-sm font-medium text-zinc-700 dark:text-zinc-200">Status</span>
            <select
              value={values.status}
              onChange={(event) => updateField('status', event.target.value as Status)}
              className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-700 dark:bg-zinc-950"
            >
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>
          <TextField
            label="Skills"
            className="sm:col-span-2"
            value={values.skills}
            error={submitted ? errors.skills : ''}
            placeholder="React, TypeScript, REST APIs"
            onChange={(value) => updateField('skills', value)}
          />
          <TextField
            label="GitHub URL"
            value={values.github}
            error={submitted ? errors.github : ''}
            onChange={(value) => updateField('github', value)}
          />
          <TextField
            label="Portfolio URL"
            value={values.portfolio}
            error={submitted ? errors.portfolio : ''}
            onChange={(value) => updateField('portfolio', value)}
          />
          <TextArea
            label="Summary"
            value={values.summary}
            onChange={(value) => updateField('summary', value)}
          />
          <TextArea
            label="Experience"
            value={values.experience}
            onChange={(value) => updateField('experience', value)}
          />

          <div className="flex flex-col gap-3 border-t border-zinc-200 pt-4 dark:border-zinc-800 sm:col-span-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center rounded-lg border border-zinc-200 px-4 py-2.5 text-sm font-semibold transition hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 dark:focus:ring-offset-zinc-900"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add applicant
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

interface FieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  placeholder?: string;
  className?: string;
}

function TextField({ label, value, onChange, error, type = 'text', placeholder, className = '' }: FieldProps) {
  return (
    <label className={`block ${className}`}>
      <span className="text-sm font-medium text-zinc-700 dark:text-zinc-200">{label}</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        type={type}
        placeholder={placeholder}
        className={`mt-1 w-full rounded-lg border bg-white px-3 py-2.5 text-sm outline-none transition focus:ring-2 dark:bg-zinc-950 ${
          error
            ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
            : 'border-zinc-300 focus:border-emerald-500 focus:ring-emerald-500/20 dark:border-zinc-700'
        }`}
      />
      {error ? <span className="mt-1 block text-sm text-rose-600 dark:text-rose-300">{error}</span> : null}
    </label>
  );
}

function TextArea({ label, value, onChange }: Omit<FieldProps, 'type' | 'error'>) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-zinc-700 dark:text-zinc-200">{label}</span>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={4}
        className="mt-1 w-full resize-none rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-700 dark:bg-zinc-950"
      />
    </label>
  );
}

function isLikelyUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
}
