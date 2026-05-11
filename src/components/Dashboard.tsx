import {
  AlertCircle,
  BriefcaseBusiness,
  ChevronLeft,
  ChevronRight,
  Filter,
  ListFilter,
  Loader2,
  LogOut,
  Moon,
  Plus,
  RefreshCcw,
  Search,
  Sun,
  Users,
} from 'lucide-react';
import { useMemo } from 'react';
import { formatDate, statusOptions } from '../data';
import type { DashboardAction, DashboardState } from '../reducer';
import type { Applicant, Status } from '../types';
import { ApplicantDetail } from './ApplicantDetail';
import { Avatar } from './Avatar';
import { StatusBadge } from './StatusBadge';

interface DashboardProps {
  state: DashboardState;
  dispatch: React.Dispatch<DashboardAction>;
  onRefresh: () => void;
  onToggleTheme: () => void;
}

export function Dashboard({ state, dispatch, onRefresh, onToggleTheme }: DashboardProps) {
  const skills = useMemo(() => {
    return Array.from(new Set(state.applicants.flatMap((applicant) => applicant.skills))).sort();
  }, [state.applicants]);

  const filteredApplicants = useMemo(() => {
    const query = state.query.trim().toLowerCase();

    return state.applicants.filter((applicant) => {
      const matchesQuery =
        !query ||
        applicant.name.toLowerCase().includes(query) ||
        applicant.email.toLowerCase().includes(query) ||
        applicant.college.toLowerCase().includes(query) ||
        applicant.skills.some((skill) => skill.toLowerCase().includes(query));
      const matchesStatus = state.statusFilter === 'All' || applicant.status === state.statusFilter;
      const matchesSkill = !state.skillFilter || applicant.skills.includes(state.skillFilter);

      return matchesQuery && matchesStatus && matchesSkill;
    });
  }, [state.applicants, state.query, state.skillFilter, state.statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredApplicants.length / state.pageSize));
  const safePage = Math.min(state.page, totalPages);
  const paginatedApplicants = filteredApplicants.slice((safePage - 1) * state.pageSize, safePage * state.pageSize);
  const selectedApplicant = state.applicants.find((applicant) => applicant.id === state.selectedId);
  const manualCount = state.applicants.filter((applicant) => applicant.source === 'Manual').length;
  const activePipelineCount = state.applicants.filter((applicant) => applicant.status !== 'Rejected').length;
  const offerCount = state.applicants.filter((applicant) => applicant.status === 'Offer').length;

  return (
    <main className="min-h-screen bg-paper text-zinc-950 transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-50">
      <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/90 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/88">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-3 px-4 py-3 lg:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-zinc-950 text-white dark:bg-white dark:text-zinc-950">
              <BriefcaseBusiness className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h1 className="truncate text-lg font-bold sm:text-xl">Candidate Management Dashboard</h1>
              <p className="hidden text-sm text-zinc-500 dark:text-zinc-400 sm:block">Upteky developer internship task</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onRefresh}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 transition hover:bg-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
              aria-label="Refresh public API data"
              title="Refresh public API data"
            >
              <RefreshCcw className={`h-4 w-4 ${state.loading ? 'animate-spin' : ''}`} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 transition hover:bg-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
              aria-label="Toggle theme"
              title="Toggle theme"
            >
              {state.darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => dispatch({ type: 'LOGOUT' })}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 transition hover:bg-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
              aria-label="Log out"
              title="Log out"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1500px] px-4 py-4 lg:px-6 lg:py-6">
        {state.error ? (
          <div className="mb-4 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-100">
            <AlertCircle className="mt-0.5 h-4 w-4" aria-hidden="true" />
            {state.error}
          </div>
        ) : null}

        <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <MetricTile label="Total applicants" value={state.applicants.length} helper={`${activePipelineCount} active`} />
          <MetricTile label="Offers" value={offerCount} helper="Ready for HR round" accent="emerald" />
          <MetricTile label="Manual adds" value={manualCount} helper="Saved locally" accent="indigo" />
          <MetricTile label="Current view" value={filteredApplicants.length} helper={`${state.statusFilter} status`} accent="amber" />
        </section>

        <section className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1fr)_390px]">
          <div className="min-w-0 space-y-4">
            <div className="rounded-lg border border-zinc-200 bg-white p-4 shadow-soft dark:border-zinc-800 dark:bg-zinc-900">
              <div className="grid gap-3 lg:grid-cols-[minmax(260px,1fr)_190px_190px_auto]">
                <label className="relative block">
                  <span className="sr-only">Search applicants</span>
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                  <input
                    value={state.query}
                    onChange={(event) => dispatch({ type: 'SET_QUERY', value: event.target.value })}
                    placeholder="Search by name, email, college, or skill"
                    className="w-full rounded-lg border border-zinc-300 bg-white py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-700 dark:bg-zinc-950"
                    type="search"
                  />
                </label>

                <label className="relative block">
                  <span className="sr-only">Filter by status</span>
                  <ListFilter className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                  <select
                    value={state.statusFilter}
                    onChange={(event) =>
                      dispatch({ type: 'SET_STATUS', value: event.target.value as Status | 'All' })
                    }
                    className="w-full appearance-none rounded-lg border border-zinc-300 bg-white py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-700 dark:bg-zinc-950"
                  >
                    <option value="All">All statuses</option>
                    {statusOptions.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="relative block">
                  <span className="sr-only">Filter by skill</span>
                  <Filter className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                  <select
                    value={state.skillFilter}
                    onChange={(event) => dispatch({ type: 'SET_SKILL', value: event.target.value })}
                    className="w-full appearance-none rounded-lg border border-zinc-300 bg-white py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-700 dark:bg-zinc-950"
                  >
                    <option value="">All skills</option>
                    {skills.map((skill) => (
                      <option key={skill} value={skill}>
                        {skill}
                      </option>
                    ))}
                  </select>
                </label>

                <button
                  type="button"
                  onClick={() => dispatch({ type: 'OPEN_FORM' })}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 dark:focus:ring-offset-zinc-900"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Add
                </button>
              </div>
            </div>

            <ApplicantList
              applicants={paginatedApplicants}
              loading={state.loading}
              selectedId={state.selectedId}
              onSelect={(id) => dispatch({ type: 'SELECT_APPLICANT', id })}
            />

            <Pagination
              page={safePage}
              pageSize={state.pageSize}
              totalPages={totalPages}
              totalItems={filteredApplicants.length}
              onPageChange={(page) => dispatch({ type: 'SET_PAGE', value: page })}
              onPageSizeChange={(size) => dispatch({ type: 'SET_PAGE_SIZE', value: size })}
            />
          </div>

          <ApplicantDetail applicant={selectedApplicant} />
        </section>
      </div>
    </main>
  );
}

interface MetricTileProps {
  label: string;
  value: number;
  helper: string;
  accent?: 'emerald' | 'indigo' | 'amber';
}

function MetricTile({ label, value, helper, accent = 'zinc' as MetricTileProps['accent'] }: MetricTileProps) {
  const accentClasses = {
    emerald: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-200',
    indigo: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-200',
    amber: 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-200',
    zinc: 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200',
  };

  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-4 shadow-soft dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{label}</p>
        <span className={`inline-flex h-9 w-9 items-center justify-center rounded-lg ${accentClasses[accent ?? 'zinc']}`}>
          <Users className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
      <p className="mt-3 text-3xl font-bold">{value}</p>
      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{helper}</p>
    </div>
  );
}

interface ApplicantListProps {
  applicants: Applicant[];
  loading: boolean;
  selectedId: string | null;
  onSelect: (id: string) => void;
}

function ApplicantList({ applicants, loading, selectedId, onSelect }: ApplicantListProps) {
  if (loading && applicants.length === 0) {
    return (
      <div className="flex min-h-[360px] items-center justify-center rounded-lg border border-zinc-200 bg-white p-8 text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" aria-hidden="true" />
        Loading applicants
      </div>
    );
  }

  if (applicants.length === 0) {
    return (
      <div className="flex min-h-[360px] flex-col items-center justify-center rounded-lg border border-dashed border-zinc-300 bg-white p-8 text-center dark:border-zinc-700 dark:bg-zinc-900">
        <Users className="h-10 w-10 text-zinc-400" aria-hidden="true" />
        <h2 className="mt-3 text-lg font-bold">No applicants found</h2>
        <p className="mt-1 max-w-sm text-sm text-zinc-500 dark:text-zinc-400">Adjust search or filters to widen the list.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-soft dark:border-zinc-800 dark:bg-zinc-900">
      <div className="hidden overflow-x-auto md:block">
        <table className="min-w-full divide-y divide-zinc-200 text-left text-sm dark:divide-zinc-800">
          <thead className="bg-zinc-50 text-xs uppercase tracking-[0.14em] text-zinc-500 dark:bg-zinc-950 dark:text-zinc-400">
            <tr>
              <th className="px-4 py-3 font-bold">Name</th>
              <th className="px-4 py-3 font-bold">College</th>
              <th className="px-4 py-3 font-bold">Skills</th>
              <th className="px-4 py-3 font-bold">Status</th>
              <th className="px-4 py-3 font-bold">Applied</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {applicants.map((applicant) => (
              <tr
                key={applicant.id}
                onClick={() => onSelect(applicant.id)}
                className={`cursor-pointer transition hover:bg-zinc-50 dark:hover:bg-zinc-800/60 ${
                  applicant.id === selectedId ? 'bg-emerald-50/70 dark:bg-emerald-500/10' : ''
                }`}
              >
                <td className="px-4 py-4">
                  <div className="flex min-w-[220px] items-center gap-3">
                    <Avatar name={applicant.name} avatar={applicant.avatar} />
                    <div>
                      <p className="font-semibold text-zinc-950 dark:text-zinc-50">{applicant.name}</p>
                      <p className="text-zinc-500 dark:text-zinc-400">{applicant.email}</p>
                    </div>
                  </div>
                </td>
                <td className="max-w-[240px] px-4 py-4 text-zinc-700 dark:text-zinc-300">{applicant.college}</td>
                <td className="px-4 py-4">
                  <div className="flex min-w-[210px] flex-wrap gap-1.5">
                    {applicant.skills.slice(0, 3).map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-4">
                  <StatusBadge status={applicant.status} />
                </td>
                <td className="px-4 py-4 text-zinc-500 dark:text-zinc-400">{formatDate(applicant.appliedDate)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid divide-y divide-zinc-100 dark:divide-zinc-800 md:hidden">
        {applicants.map((applicant) => (
          <button
            key={applicant.id}
            type="button"
            onClick={() => onSelect(applicant.id)}
            className={`p-4 text-left transition hover:bg-zinc-50 dark:hover:bg-zinc-800/60 ${
              applicant.id === selectedId ? 'bg-emerald-50/70 dark:bg-emerald-500/10' : ''
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <Avatar name={applicant.name} avatar={applicant.avatar} />
                <div className="min-w-0">
                  <p className="truncate font-semibold">{applicant.name}</p>
                  <p className="truncate text-sm text-zinc-500 dark:text-zinc-400">{applicant.email}</p>
                </div>
              </div>
              <StatusBadge status={applicant.status} />
            </div>
            <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-300">{applicant.college}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {applicant.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

interface PaginationProps {
  page: number;
  pageSize: number;
  totalPages: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

function Pagination({ page, pageSize, totalPages, totalItems, onPageChange, onPageSizeChange }: PaginationProps) {
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-zinc-200 bg-white p-3 shadow-soft dark:border-zinc-800 dark:bg-zinc-900 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-zinc-500 dark:text-zinc-400">
        Page <span className="font-semibold text-zinc-900 dark:text-zinc-100">{page}</span> of{' '}
        <span className="font-semibold text-zinc-900 dark:text-zinc-100">{totalPages}</span> · {totalItems} applicants
      </p>
      <div className="flex items-center gap-2">
        <select
          value={pageSize}
          onChange={(event) => onPageSizeChange(Number(event.target.value))}
          className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-700 dark:bg-zinc-950"
          aria-label="Applicants per page"
        >
          {[5, 8, 12].map((size) => (
            <option key={size} value={size}>
              {size} / page
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, page - 1))}
          disabled={page <= 1}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 transition hover:bg-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
          aria-label="Previous page"
          title="Previous page"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, page + 1))}
          disabled={page >= totalPages}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 transition hover:bg-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
          aria-label="Next page"
          title="Next page"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
