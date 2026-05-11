export type Status = 'Applied' | 'Screening' | 'Interview' | 'Offer' | 'Rejected';
export type ApplicantSource = 'API' | 'Manual';

export interface Applicant {
  id: string;
  name: string;
  email: string;
  college: string;
  skills: string[];
  status: Status;
  phone: string;
  location: string;
  appliedDate: string;
  avatar: string;
  summary: string;
  experience: string;
  source: ApplicantSource;
  rating: number;
  github?: string;
  portfolio?: string;
}

export interface DummyUser {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  image: string;
  university?: string;
  company?: {
    title?: string;
    department?: string;
  };
  address?: {
    city?: string;
    state?: string;
    country?: string;
  };
}
