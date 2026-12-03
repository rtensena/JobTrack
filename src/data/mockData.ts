export interface Application {
  id: string;
  companyName: string;
  position: string;
  category: string;
  employmentType: 'Full-time' | 'Part-time' | 'Contract' | 'Internship' | 'Freelance';
  workArrangement: 'Remote' | 'Hybrid' | 'On-site';
  location: string;
  salaryRange?: string;
  applicationDate: string;
  status: 'Wishlist' | 'Applied' | 'Under Review' | 'Assessment' | 'Interview' | 'Offered' | 'Rejected' | 'Withdrawn';
  contactPerson?: string;
  contactEmail?: string;
  notes?: string;
}

export interface Interview {
  id: string;
  applicationId: string;
  companyName: string;
  position: string;
  interviewStage: string;
  date: string;
  time: string;
  locationOrLink: string;
  notes: string;
  result: 'Scheduled' | 'Passed' | 'Failed' | 'Rescheduled';
}

export const initialApplications: Application[] = [
  {
    id: '1',
    companyName: 'Linear',
    position: 'Senior Frontend Engineer',
    category: 'Engineering',
    employmentType: 'Full-time',
    workArrangement: 'Remote',
    location: 'San Francisco, CA',
    salaryRange: '$160k - $200k',
    applicationDate: '2026-02-10',
    status: 'Interview',
    contactPerson: 'Alex Rivera',
    contactEmail: 'alex@linear.app',
    notes: 'Had initial recruiter chat. Technical round scheduled for next week.'
  },
  {
    id: '2',
    companyName: 'Vercel',
    position: 'Full Stack Developer',
    category: 'Engineering',
    employmentType: 'Full-time',
    workArrangement: 'Remote',
    location: 'Remote',
    salaryRange: '$150k - $190k',
    applicationDate: '2026-02-12',
    status: 'Assessment',
    contactPerson: 'Sarah Jenkins',
    contactEmail: 's.jenkins@vercel.com',
    notes: 'Completed take-home project. Awaiting feedback.'
  },
  {
    id: '3',
    companyName: 'Notion',
    position: 'Product Engineer',
    category: 'Product',
    employmentType: 'Full-time',
    workArrangement: 'Hybrid',
    location: 'New York, NY',
    salaryRange: '$170k - $210k',
    applicationDate: '2026-02-14',
    status: 'Under Review',
    notes: 'Referred by internal employee.'
  },
  {
    id: '4',
    companyName: 'Stripe',
    position: 'Software Engineer, Frontend',
    category: 'Engineering',
    employmentType: 'Full-time',
    workArrangement: 'On-site',
    location: 'Seattle, WA',
    salaryRange: '$180k - $220k',
    applicationDate: '2026-01-20',
    status: 'Rejected',
    notes: 'Position closed due to re-prioritization.'
  },
  {
    id: '5',
    companyName: 'Figma',
    position: 'UI Engineer',
    category: 'Design Systems',
    employmentType: 'Full-time',
    workArrangement: 'Remote',
    location: 'San Francisco, CA',
    salaryRange: '$175k - $215k',
    applicationDate: '2026-02-18',
    status: 'Offered',
    contactPerson: 'Jessica Wong',
    contactEmail: 'jwong@figma.com',
    notes: 'Received offer! Reviewing compensation package.'
  }
];

export const initialInterviews: Interview[] = [
  {
    id: 'i1',
    applicationId: '1',
    companyName: 'Linear',
    position: 'Senior Frontend Engineer',
    interviewStage: 'Technical Deep Dive',
    date: '2026-02-25',
    time: '14:00 PST',
    locationOrLink: 'https://meet.google.com/abc-defg-hij',
    notes: 'Focus on React performance and state management.',
    result: 'Scheduled'
  },
  {
    id: 'i2',
    applicationId: '2',
    companyName: 'Vercel',
    position: 'Full Stack Developer',
    interviewStage: 'System Architecture',
    date: '2026-02-26',
    time: '10:00 PST',
    locationOrLink: 'https://zoom.us/j/123456789',
    notes: 'Prepare system design for edge caching.',
    result: 'Scheduled'
  }
];
