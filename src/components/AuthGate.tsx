import { FormEvent, useMemo, useState } from 'react';
import { BriefcaseBusiness, LockKeyhole, Moon, ShieldCheck, Sun } from 'lucide-react';

interface AuthGateProps {
  darkMode: boolean;
  onToggleTheme: () => void;
  onLogin: () => void;
}

export function AuthGate({ darkMode, onToggleTheme, onLogin }: AuthGateProps) {
  const [email, setEmail] = useState('recruiter@upteky.com');
  const [password, setPassword] = useState('upteky2026');
  const [submitted, setSubmitted] = useState(false);

  const errors = useMemo(() => {
    return {
      email: /\S+@\S+\.\S+/.test(email.trim()) ? '' : 'Enter a valid email address.',
      password: password.trim().length >= 6 ? '' : 'Password must be at least 6 characters.',
    };
  }, [email, password]);

  const isValid = !errors.email && !errors.password;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);

    if (isValid) {
      onLogin();
    }
  }

  return (
    <main className="min-h-screen bg-paper text-zinc-950 transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-50">
      <div className="mx-auto grid min-h-screen max-w-6xl items-center gap-8 px-4 py-8 lg:grid-cols-[1fr_420px] lg:px-8">
        <section className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-zinc-950 text-white dark:bg-white dark:text-zinc-950">
              <BriefcaseBusiness className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">
                Upteky Hiring
              </p>
              <h1 className="text-3xl font-bold tracking-normal sm:text-5xl">Candidate Management Dashboard</h1>
            </div>
          </div>

          <div className="grid max-w-2xl gap-3 sm:grid-cols-3">
            {[
              ['Typed pipeline', 'Applicants, statuses, details'],
              ['API powered', 'DummyJSON data with fallback'],
              ['Responsive', 'Mobile and desktop workflows'],
            ].map(([label, detail]) => (
              <div
                key={label}
                className="rounded-lg border border-zinc-200 bg-white p-4 shadow-soft dark:border-zinc-800 dark:bg-zinc-900"
              >
                <p className="text-sm font-semibold">{label}</p>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-lg border border-zinc-200 bg-white p-5 shadow-soft dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-200">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-lg font-bold">Recruiter access</h2>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">Demo authentication layer</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 transition hover:bg-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
              aria-label="Toggle theme"
              title="Toggle theme"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit} noValidate>
            <label className="block">
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-200">Email</span>
              <input
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-700 dark:bg-zinc-950"
                type="email"
                autoComplete="email"
              />
              {submitted && errors.email ? <span className="mt-1 block text-sm text-rose-600">{errors.email}</span> : null}
            </label>

            <label className="block">
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-200">Password</span>
              <input
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-700 dark:bg-zinc-950"
                type="password"
                autoComplete="current-password"
              />
              {submitted && errors.password ? (
                <span className="mt-1 block text-sm text-rose-600">{errors.password}</span>
              ) : null}
            </label>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-zinc-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus:ring-offset-zinc-900"
            >
              <LockKeyhole className="h-4 w-4" aria-hidden="true" />
              Continue
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
