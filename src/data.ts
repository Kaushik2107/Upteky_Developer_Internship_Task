import type { Applicant, DummyUser, Status } from './types';

export const statusOptions: Status[] = ['Applied', 'Screening', 'Interview', 'Offer', 'Rejected'];

export const statusStyles: Record<Status, string> = {
  Applied:
    'border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-200',
  Screening:
    'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200',
  Interview:
    'border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-200',
  Offer:
    'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200',
  Rejected:
    'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200',
};

export const statusDotStyles: Record<Status, string> = {
  Applied: 'bg-sky-500',
  Screening: 'bg-amber-500',
  Interview: 'bg-indigo-500',
  Offer: 'bg-emerald-500',
  Rejected: 'bg-rose-500',
};

const skillPools = [
  ['React', 'TypeScript', 'Tailwind CSS'],
  ['Node.js', 'Express', 'MongoDB'],
  ['JavaScript', 'HTML', 'CSS'],
  ['Next.js', 'REST APIs', 'Figma'],
  ['Python', 'Django', 'PostgreSQL'],
  ['React Native', 'Firebase', 'UI Testing'],
  ['Java', 'Spring Boot', 'MySQL'],
  ['Vue', 'Pinia', 'Accessibility'],
];

const fallbackColleges = [
  'National Institute of Technology',
  'Indian Institute of Information Technology',
  'Delhi Technological University',
  'Vellore Institute of Technology',
  'Manipal Institute of Technology',
  'SRM Institute of Science and Technology',
  'Pune Institute of Computer Technology',
  'Amity University',
];

const fallbackSummaries = [
  'Built placement portal features and led frontend polish for a student developer group.',
  'Enjoys translating product requirements into responsive interfaces and reliable APIs.',
  'Contributed to open-source dashboards with strong attention to component structure.',
  'Comfortable pairing design details with pragmatic engineering decisions.',
  'Focused on clean state management, validation, and maintainable UI patterns.',
];

const manualApplicantsKey = 'upteky-manual-applicants';
const authKey = 'upteky-authenticated';
const themeKey = 'upteky-dark-mode';

export const demoFallbackApplicants: Applicant[] = [
  {
    id: 'fallback-1',
    name: 'Aarav Mehta',
    email: 'aarav.mehta@example.com',
    college: 'Delhi Technological University',
    skills: ['React', 'TypeScript', 'REST APIs'],
    status: 'Interview',
    phone: '+91 98765 42110',
    location: 'New Delhi, India',
    appliedDate: '2026-04-21',
    avatar: '',
    summary: 'Frontend-focused candidate with strong project ownership and clear communication.',
    experience: 'Built a campus recruitment tracker with reusable React components.',
    source: 'API',
    rating: 4.6,
    github: 'https://github.com/aarav-mehta',
    portfolio: 'https://aarav-mehta.dev',
  },
  {
    id: 'fallback-2',
    name: 'Isha Rao',
    email: 'isha.rao@example.com',
    college: 'Vellore Institute of Technology',
    skills: ['Node.js', 'MongoDB', 'Express'],
    status: 'Screening',
    phone: '+91 99887 34210',
    location: 'Bengaluru, India',
    appliedDate: '2026-04-24',
    avatar: '',
    summary: 'Backend-oriented applicant who documents decisions and writes careful API contracts.',
    experience: 'Created a role-based task manager using Express and JWT authentication.',
    source: 'API',
    rating: 4.2,
  },
  {
    id: 'fallback-3',
    name: 'Kabir Singh',
    email: 'kabir.singh@example.com',
    college: 'Manipal Institute of Technology',
    skills: ['Next.js', 'Tailwind CSS', 'Figma'],
    status: 'Offer',
    phone: '+91 90909 55443',
    location: 'Jaipur, India',
    appliedDate: '2026-04-28',
    avatar: '',
    summary: 'Design-aware engineer with a polished portfolio and thoughtful UI systems.',
    experience: 'Shipped a responsive event discovery app with search and saved lists.',
    source: 'API',
    rating: 4.8,
    portfolio: 'https://kabir-ui.dev',
  },
  {
    id: 'fallback-4',
    name: 'Meera Nair',
    email: 'meera.nair@example.com',
    college: 'Pune Institute of Computer Technology',
    skills: ['Python', 'Django', 'PostgreSQL'],
    status: 'Applied',
    phone: '+91 91234 87650',
    location: 'Kochi, India',
    appliedDate: '2026-05-01',
    avatar: '',
    summary: 'Full-stack learner with dependable fundamentals and a steady delivery style.',
    experience: 'Built a Django booking system with admin reporting and validation.',
    source: 'API',
    rating: 3.9,
  },
  {
    id: 'fallback-5',
    name: 'Rohan Kapoor',
    email: 'rohan.kapoor@example.com',
    college: 'Indian Institute of Information Technology',
    skills: ['Java', 'Spring Boot', 'MySQL'],
    status: 'Rejected',
    phone: '+91 90000 11882',
    location: 'Hyderabad, India',
    appliedDate: '2026-05-03',
    avatar: '',
    summary: 'Strong backend coursework, but current internship profile needs closer frontend fit.',
    experience: 'Implemented a library management backend with normalized relational models.',
    source: 'API',
    rating: 3.4,
  },
];

export function mapDummyUserToApplicant(user: DummyUser): Applicant {
  const index = user.id % skillPools.length;
  const status = statusOptions[user.id % statusOptions.length];
  const skills = skillPools[index] ?? skillPools[0];
  const city = user.address?.city ?? 'Remote';
  const region = user.address?.state ?? user.address?.country ?? 'India';
  const college = user.university ?? fallbackColleges[index] ?? fallbackColleges[0];
  const role = user.company?.title ?? 'Student Developer';
  const department = user.company?.department ?? 'Product Engineering';
  const appliedDate = new Date(2026, 3, Math.min(28, 4 + user.id)).toISOString();

  return {
    id: `api-${user.id}`,
    name: `${user.firstName} ${user.lastName}`,
    email: user.email,
    college,
    skills: [...skills],
    status,
    phone: user.phone,
    location: `${city}, ${region}`,
    appliedDate,
    avatar: user.image,
    summary: fallbackSummaries[user.id % fallbackSummaries.length] ?? fallbackSummaries[0],
    experience: `${role} profile from ${department}, mapped from DummyJSON public user data.`,
    source: 'API',
    rating: Number((3.6 + (user.id % 7) * 0.18).toFixed(1)),
    github: `https://github.com/${user.firstName.toLowerCase()}-${user.lastName.toLowerCase()}`,
    portfolio: `https://${user.firstName.toLowerCase()}${user.lastName.toLowerCase()}.dev`,
  };
}

export function loadManualApplicants(): Applicant[] {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const stored = window.localStorage.getItem(manualApplicantsKey);
    if (!stored) {
      return [];
    }

    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? (parsed as Applicant[]) : [];
  } catch {
    return [];
  }
}

export function persistManualApplicants(applicants: Applicant[]): void {
  if (typeof window === 'undefined') {
    return;
  }

  const manualApplicants = applicants.filter((applicant) => applicant.source === 'Manual');
  window.localStorage.setItem(manualApplicantsKey, JSON.stringify(manualApplicants));
}

export function loadStoredBoolean(key: 'auth' | 'theme', fallback = false): boolean {
  if (typeof window === 'undefined') {
    return fallback;
  }

  const storageKey = key === 'auth' ? authKey : themeKey;
  const stored = window.localStorage.getItem(storageKey);
  return stored ? stored === 'true' : fallback;
}

export function persistStoredBoolean(key: 'auth' | 'theme', value: boolean): void {
  if (typeof window === 'undefined') {
    return;
  }

  const storageKey = key === 'auth' ? authKey : themeKey;
  window.localStorage.setItem(storageKey, String(value));
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(date));
}
