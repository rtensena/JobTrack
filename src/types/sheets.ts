export interface Application {
  id: string;
  companyName: string;
  position: string;
  category?: string;
  employmentType?: 'Full-time' | 'Part-time' | 'Contract' | 'Internship' | 'Freelance';
  workArrangement?: 'Remote' | 'Hybrid' | 'On-site';
  location?: string;
  salaryRange?: string;
  applicationDate: string;
  status?: 'Wishlist' | 'Applied' | 'Under Review' | 'Assessment' | 'Interview' | 'Offered' | 'Rejected' | 'Withdrawn';
  contactPerson?: string;
  contactEmail?: string;
  notes?: string;
  updatedAt?: string;
}

export interface Interview {
  id: string;
  applicationId?: string;
  companyName?: string;
  position?: string;
  interviewStage?: string;
  date?: string;
  time?: string;
  locationOrLink?: string;
  notes?: string;
  result?: 'Scheduled' | 'Passed' | 'Failed' | 'Rescheduled';
  updatedAt?: string;
}
