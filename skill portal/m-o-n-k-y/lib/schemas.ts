import { z } from 'zod';

export const signupSchema = z.object({
  action: z.literal('signup'),
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6).optional(),
  role: z.enum(['student', 'company', 'admin']).optional(),
  skills: z.array(z.string()).optional()
});

export const loginSchema = z.object({
  action: z.literal('login'),
  email: z.string().email(),
  password: z.string().min(1)
});

export const jobSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  company: z.string().optional(),
  location: z.string().optional(),
  salary: z.string().optional()
});

export const applicationSchema = z.object({
  job: z.string(),
  resume: z.string().optional(),
  coverLetter: z.string().optional()
});

export const profileUpdateSchema = z.object({
  bio: z.string().optional(),
  education: z.string().optional(),
  resumeBase64: z.string().optional()
});

export const refreshSchema = z.object({
  refreshToken: z.string()
});
