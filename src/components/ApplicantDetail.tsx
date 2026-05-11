import {
  CalendarDays,
  ExternalLink,
  Github,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Star,
  UserRound,
} from 'lucide-react';
import { formatDate } from '../data';
import type { Applicant } from '../types';
import { Avatar } from './Avatar';
import { StatusBadge } from './StatusBadge';

interface ApplicantDetailProps {
  applicant: Applicant | undefined;
}

export function ApplicantDetail({ applicant }: ApplicantDetailProps) {
  if (!applicant) {
    return (
      <aside className="rounded-lg border border-dashed border-zinc-300 bg-white p-6 text-sm text-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400">
        Select an applicant to view details.
      </aside>
    );
  }

  return (
    <aside className="rounded-lg border border-zinc-200 bg-white p-5 shadow-soft dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-4">
          <Avatar name={applicant.name} avatar={applicant.avatar} size="lg" />
          <div className="min-w-0">
            <h2 className="truncate text-xl font-bold">{applicant.name}</h2>
            <p className="mt-1 truncate text-sm text-zinc-500 dark:text-zinc-400">{applicant.email}</p>
          </div>
        </div>
        <StatusBadge status={applicant.status} />
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
        <InfoRow icon={<GraduationCap className="h-4 w-4" />} label="College" value={applicant.college} />
        <InfoRow icon={<Phone className="h-4 w-4" />} label="Phone" value={applicant.phone || 'Not provided'} />
        <InfoRow icon={<MapPin className="h-4 w-4" />} label="Location" value={applicant.location || 'Remote'} />
        <InfoRow icon={<CalendarDays className="h-4 w-4" />} label="Applied" value={formatDate(applicant.appliedDate)} />
      </div>

      <div className="mt-5 rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Star className="h-4 w-4 text-amber-500" aria-hidden="true" />
            Candidate score
          </div>
          <span className="text-sm font-bold">{applicant.rating.toFixed(1)} / 5</span>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
          <div className="h-full rounded-full bg-emerald-500" style={{ width: `${Math.min(100, applicant.rating * 20)}%` }} />
        </div>
      </div>

      <section className="mt-5">
        <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">Skills</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {applicant.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-sm text-zinc-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section className="mt-5 space-y-3">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">Summary</h3>
          <p className="mt-2 text-sm leading-6 text-zinc-700 dark:text-zinc-300">{applicant.summary}</p>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">Experience</h3>
          <p className="mt-2 text-sm leading-6 text-zinc-700 dark:text-zinc-300">{applicant.experience}</p>
        </div>
      </section>

      <div className="mt-5 flex flex-wrap gap-2">
        <a
          href={`mailto:${applicant.email}`}
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 px-3 py-2 text-sm font-semibold transition hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          Email
        </a>
        {applicant.github ? (
          <a
            href={applicant.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 px-3 py-2 text-sm font-semibold transition hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            GitHub
          </a>
        ) : null}
        {applicant.portfolio ? (
          <a
            href={applicant.portfolio}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 px-3 py-2 text-sm font-semibold transition hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            Portfolio
          </a>
        ) : null}
      </div>

      <div className="mt-5 flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
        <UserRound className="h-4 w-4" aria-hidden="true" />
        Source: {applicant.source}
      </div>
    </aside>
  );
}

interface InfoRowProps {
  icon: JSX.Element;
  label: string;
  value: string;
}

function InfoRow({ icon, label, value }: InfoRowProps) {
  return (
    <div className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
        {icon}
        {label}
      </div>
      <p className="mt-2 text-sm font-medium text-zinc-800 dark:text-zinc-100">{value}</p>
    </div>
  );
}
