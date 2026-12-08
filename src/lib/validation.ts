import { z } from 'zod';

export const applicationSchema = z.object({
  companyName: z.string().min(1, 'Company name is required'),
  position: z.string().min(1, 'Position is required'),
  category: z.string().optional(),
  employmentType: z.enum(['Full-time', 'Part-time', 'Contract', 'Internship', 'Freelance']).optional(),
  workArrangement: z.enum(['Remote', 'Hybrid', 'On-site']).optional(),
  location: z.string().optional(),
  salaryRange: z.string().optional(),
  applicationDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be YYYY-MM-DD'),
  status: z.enum(['Wishlist', 'Applied', 'Under Review', 'Assessment', 'Interview', 'Offered', 'Rejected', 'Withdrawn']).optional(),
  contactPerson: z.string().optional(),
  contactEmail: z.string().email().optional().or(z.literal('')),
  notes: z.string().optional(),
});

export const interviewSchema = z.object({
  applicationId: z.string().min(1, 'Application ID is required'),
  companyName: z.string().min(1, 'Company name is required'),
  position: z.string().min(1, 'Position is required'),
  interviewStage: z.string().min(1, 'Interview stage is required'),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be YYYY-MM-DD'),
  time: z.string().min(1, 'Time is required'),
  locationOrLink: z.string().optional(),
  notes: z.string().optional(),
  result: z.enum(['Scheduled', 'Passed', 'Failed', 'Rescheduled']).optional(),
});

export type ApplicationInput = z.infer<typeof applicationSchema>;
export type InterviewInput = z.infer<typeof interviewSchema>;