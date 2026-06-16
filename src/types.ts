export interface Testimonial {
  id: string;
  name: string;
  role: string;
  storeCategory: string;
  revenue: string;
  timePeriod: string;
  quote: string;
  avatarUrl?: string;
  rating: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  details: string[];
  iconName: string;
}

export interface ApplicationSubmission {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  experienceLevel: 'beginner' | 'intermediate' | 'experienced';
  commitmentTime: string; // e.g. 1-2 hours, 3-5 hours, etc.
  capitalBudget: string; // e.g. <$1k, $1k-$5k, $5k+
  aboutMe: string;
  status: 'pending' | 'approved' | 'reviewed';
  submittedAt: string;
}

export interface BookedMeeting {
  id: string;
  applicationId?: string;
  name: string;
  email: string;
  date: string;
  timeSlot: string;
  timezone: string;
  notes?: string;
  bookedAt: string;
}
