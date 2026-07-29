export type Role = 'college' | 'professor';

export type Professor = {
  id: string;
  name: string;
  title: string;
  institution: string;
  city: string;
  avatar: string;
  verified: boolean;
  rating: number;
  reviews: number;
  experience: number;
  courses: number;
  availability: string;
  availabilityTone: 'success' | 'warning' | 'neutral';
  mode: string[];
  subjects: string[];
  expertise: string[];
  education: string[];
  languages: string[];
  expectedRate: string;
  match: number;
  matchReasons: string[];
  bio: string;
  shortlisted?: boolean;
  invited?: boolean;
};

export type Opportunity = {
  id: string;
  title: string;
  college: string;
  logo: string;
  location: string;
  mode: 'On campus' | 'Online' | 'Hybrid';
  subject: string;
  period: string;
  schedule: string;
  compensation: string;
  applicants: number;
  posted: string;
  match: number;
  description: string;
  skills: string[];
  applied?: boolean;
  saved?: boolean;
};

export type PipelineCandidate = {
  id: string;
  professorId: string;
  name: string;
  avatar: string;
  role: string;
  course: string;
  status: 'Matched' | 'Invited' | 'Interview' | 'Offer' | 'Onboarding';
  match: number;
  updated: string;
};

export type Contract = {
  id: string;
  professor: string;
  course: string;
  type: string;
  amount: string;
  status: 'Draft' | 'Pending signature' | 'Signed' | 'Completed';
  updated: string;
  progress: number;
};

export type MessageThread = {
  id: string;
  name: string;
  avatar: string;
  subtitle: string;
  preview: string;
  time: string;
  unread: number;
  online?: boolean;
};

export type Toast = {
  id: number;
  title: string;
  message?: string;
  tone?: 'success' | 'info';
};
