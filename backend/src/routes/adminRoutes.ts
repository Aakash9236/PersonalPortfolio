import bcrypt from 'bcryptjs';
import { Router } from 'express';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { repo } from '../db/repository.js';
import { AuthenticatedRequest, getJwtSecret, requireAuth } from '../middleware/auth.js';
import { isCloudinaryConfigured, processUploadedAsset, uploadMiddleware } from '../utils/upload.js';

export const adminRouter = Router();

adminRouter.post('/login', async (req, res) => {
  const schema = z.object({
    email: z.string().email(),
    password: z.string().min(4),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Valid email and password are required' });
    return;
  }

  const admin = await repo.findAdminByEmail(parsed.data.email);
  if (!admin) {
    res.status(401).json({ error: 'Invalid credentials' });
    return;
  }

  const valid = await bcrypt.compare(parsed.data.password, admin.passwordHash);
  if (!valid) {
    res.status(401).json({ error: 'Invalid credentials' });
    return;
  }

  const token = jwt.sign(
    { sub: admin.id, email: admin.email, name: admin.name },
    getJwtSecret(),
    { expiresIn: '7d' }
  );

  res.json({
    token,
    admin: { id: admin.id, email: admin.email, name: admin.name },
  });
});

adminRouter.use(requireAuth);

adminRouter.get('/me', (req: AuthenticatedRequest, res) => {
  res.json({
    admin: req.admin,
    cloudinaryConfigured: isCloudinaryConfigured(),
    databaseMode: repo.mode,
  });
});

adminRouter.get('/analytics', async (_req, res) => {
  const summary = await repo.getAnalyticsSummary();
  res.json(summary);
});

// Projects CRUD
const projectInputSchema = z.object({
  slug: z.string().min(2),
  title: z.string().min(2),
  subtitle: z.string().min(2),
  category: z.string().min(2),
  featured: z.boolean().default(false),
  sortOrder: z.number().int().default(0),
  overview: z.string().min(5),
  problemStatement: z.string().min(5),
  solution: z.string().min(5),
  architecture: z.string().min(5),
  techStack: z.array(z.string()).default([]),
  features: z.array(z.string()).default([]),
  contributions: z.array(z.string()).default([]),
  challenges: z.array(z.string()).default([]),
  lessonsLearned: z.array(z.string()).default([]),
  futureImprovements: z.array(z.string()).default([]),
  screenshots: z.array(z.string()).default([]),
  videos: z.array(z.string()).default([]),
  liveUrl: z.string().nullable().optional(),
  githubUrl: z.string().nullable().optional(),
  metrics: z.record(z.string()).nullable().optional(),
  published: z.boolean().default(true),
});

adminRouter.get('/projects', async (_req, res) => {
  const projects = await repo.getProjects(true);
  res.json(projects);
});

adminRouter.post('/projects', async (req, res) => {
  const parsed = projectInputSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid project payload', details: parsed.error.flatten() });
    return;
  }
  const created = await repo.createProject(parsed.data);
  res.status(201).json(created);
});

adminRouter.put('/projects/:id', async (req, res) => {
  const parsed = projectInputSchema.partial().safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid update payload', details: parsed.error.flatten() });
    return;
  }
  const updated = await repo.updateProject(req.params.id, parsed.data);
  if (!updated) {
    res.status(404).json({ error: 'Project not found' });
    return;
  }
  res.json(updated);
});

adminRouter.delete('/projects/:id', async (req, res) => {
  const deleted = await repo.deleteProject(req.params.id);
  if (!deleted) {
    res.status(404).json({ error: 'Project not found' });
    return;
  }
  res.json({ ok: true });
});

// Experience CRUD
const experienceInputSchema = z.object({
  company: z.string().min(2),
  role: z.string().min(2),
  period: z.string().min(2),
  location: z.string().min(2),
  overview: z.string().min(5),
  responsibilities: z.array(z.string()).default([]),
  technologies: z.array(z.string()).default([]),
  architecture: z.string().min(3),
  contribution: z.string().min(3),
  challenges: z.string().min(3),
  solutions: z.string().min(3),
  businessImpact: z.string().min(3),
  sortOrder: z.number().int().default(0),
  published: z.boolean().default(true),
});

adminRouter.get('/experiences', async (_req, res) => {
  res.json(await repo.getExperiences(true));
});

adminRouter.post('/experiences', async (req, res) => {
  const parsed = experienceInputSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid experience payload', details: parsed.error.flatten() });
    return;
  }
  res.status(201).json(await repo.createExperience(parsed.data));
});

adminRouter.put('/experiences/:id', async (req, res) => {
  const parsed = experienceInputSchema.partial().safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid update payload', details: parsed.error.flatten() });
    return;
  }
  const updated = await repo.updateExperience(req.params.id, parsed.data);
  if (!updated) {
    res.status(404).json({ error: 'Experience not found' });
    return;
  }
  res.json(updated);
});

adminRouter.delete('/experiences/:id', async (req, res) => {
  const deleted = await repo.deleteExperience(req.params.id);
  if (!deleted) {
    res.status(404).json({ error: 'Experience not found' });
    return;
  }
  res.json({ ok: true });
});

// Blog CRUD
const blogInputSchema = z.object({
  slug: z.string().min(2),
  title: z.string().min(2),
  excerpt: z.string().min(5),
  content: z.string().min(10),
  tags: z.array(z.string()).default([]),
  coverImage: z.string().nullable().optional(),
  readTime: z.string().default('5 min read'),
  published: z.boolean().default(true),
});

adminRouter.get('/blogs', async (_req, res) => {
  res.json(await repo.getBlogs(true));
});

adminRouter.post('/blogs', async (req, res) => {
  const parsed = blogInputSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid blog payload', details: parsed.error.flatten() });
    return;
  }
  res.status(201).json(await repo.createBlog(parsed.data));
});

adminRouter.put('/blogs/:id', async (req, res) => {
  const parsed = blogInputSchema.partial().safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid blog update', details: parsed.error.flatten() });
    return;
  }
  const updated = await repo.updateBlog(req.params.id, parsed.data);
  if (!updated) {
    res.status(404).json({ error: 'Blog post not found' });
    return;
  }
  res.json(updated);
});

adminRouter.delete('/blogs/:id', async (req, res) => {
  const deleted = await repo.deleteBlog(req.params.id);
  if (!deleted) {
    res.status(404).json({ error: 'Blog post not found' });
    return;
  }
  res.json({ ok: true });
});

// Resume management
adminRouter.get('/resume', async (_req, res) => {
  res.json(await repo.getResume());
});

adminRouter.put('/resume', async (req, res) => {
  const schema = z.object({
    title: z.string().min(2).optional(),
    fileUrl: z.string().min(1).optional(),
    fileName: z.string().min(2).optional(),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid resume config' });
    return;
  }
  res.json(await repo.updateResume(parsed.data));
});

adminRouter.post('/resume/upload', uploadMiddleware.single('file'), async (req, res) => {
  if (!req.file) {
    res.status(400).json({ error: 'No resume file provided' });
    return;
  }
  const uploaded = await processUploadedAsset(req.file, 'raw');
  const updated = await repo.updateResume({
    fileUrl: uploaded.url,
    fileName: req.file.originalname,
  });
  res.json({ ...updated, storage: uploaded.storage });
});

// Media upload (Images & Videos -> Cloudinary or local /uploads)
adminRouter.post('/upload', uploadMiddleware.single('file'), async (req, res) => {
  if (!req.file) {
    res.status(400).json({ error: 'No media file provided' });
    return;
  }
  const isVideo = req.file.mimetype.startsWith('video/');
  const uploaded = await processUploadedAsset(req.file, isVideo ? 'video' : 'image');
  res.status(201).json({
    url: uploaded.url,
    storage: uploaded.storage,
    type: isVideo ? 'video' : 'image',
    fileName: req.file.originalname,
  });
});

// Contacts inbox
adminRouter.get('/contacts', async (_req, res) => {
  res.json(await repo.getContacts());
});

adminRouter.patch('/contacts/:id', async (req, res) => {
  const schema = z.object({ status: z.enum(['unread', 'read', 'archived']) });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid status' });
    return;
  }
  const updated = await repo.updateContactStatus(req.params.id, parsed.data.status);
  if (!updated) {
    res.status(404).json({ error: 'Message not found' });
    return;
  }
  res.json(updated);
});
