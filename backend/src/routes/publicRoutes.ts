import path from 'node:path';
import fs from 'node:fs/promises';
import { Router } from 'express';
import { z } from 'zod';
import { repo } from '../db/repository.js';
import { buildDefaultResumePdfBuffer } from '../utils/resumePdf.js';

export const publicRouter = Router();

// Simple in-memory cache for GitHub API telemetry (10 minute TTL)
let githubCache: { data: unknown; expiresAt: number } | null = null;

publicRouter.get('/portfolio', async (_req, res) => {
  const [projects, experiences, blogs, resume] = await Promise.all([
    repo.getProjects(false),
    repo.getExperiences(false),
    repo.getBlogs(false),
    repo.getResume(),
  ]);
  res.json({ projects, experiences, blogs, resume });
});

publicRouter.get('/projects', async (_req, res) => {
  const projects = await repo.getProjects(false);
  res.json(projects);
});

publicRouter.get('/experiences', async (_req, res) => {
  const experiences = await repo.getExperiences(false);
  res.json(experiences);
});

publicRouter.get('/blogs', async (_req, res) => {
  const blogs = await repo.getBlogs(false);
  res.json(blogs);
});

publicRouter.get('/resume', async (_req, res) => {
  const resume = await repo.getResume();
  res.json(resume);
});

publicRouter.get('/resume/download', async (_req, res) => {
  await repo.incrementResumeDownloads();
  const resume = await repo.getResume();

  if (resume.fileUrl.startsWith('/uploads/')) {
    const filePath = path.resolve(process.cwd(), resume.fileUrl.replace(/^\//, ''));
    try {
      await fs.access(filePath);
      res.download(filePath, resume.fileName);
      return;
    } catch {
      // Fallback to generated PDF if uploaded file was deleted
    }
  } else if (resume.fileUrl.startsWith('http://') || resume.fileUrl.startsWith('https://')) {
    res.redirect(resume.fileUrl);
    return;
  }

  const pdfBuffer = buildDefaultResumePdfBuffer();
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="${resume.fileName}"`);
  res.send(pdfBuffer);
});

const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email(),
  phone: z.string().trim().max(40).optional(),
  subject: z.string().trim().max(160).optional(),
  message: z.string().trim().min(10).max(4000),
});

publicRouter.post('/contact', async (req, res) => {
  const parsed = contactSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid contact details', details: parsed.error.flatten() });
    return;
  }

  const created = await repo.createContact(parsed.data);
  await repo.trackEvent({
    type: 'contact_submit',
    path: '/#contact',
    target: parsed.data.subject || 'inquiry',
    referrer: req.get('referer') || null,
    userAgent: req.get('user-agent') || null,
  });

  res.status(201).json({ ok: true, id: created.id, message: 'Inquiry recorded successfully.' });
});

const analyticsSchema = z.object({
  type: z.string().trim().min(1).max(60),
  path: z.string().trim().min(1).max(200),
  target: z.string().trim().max(160).optional(),
});

publicRouter.post('/analytics/track', async (req, res) => {
  const parsed = analyticsSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid analytics payload' });
    return;
  }
  await repo.trackEvent({
    type: parsed.data.type,
    path: parsed.data.path,
    target: parsed.data.target ?? null,
    referrer: req.get('referer') || null,
    userAgent: req.get('user-agent') || null,
  });
  res.status(202).json({ ok: true });
});

publicRouter.get('/github', async (_req, res) => {
  if (githubCache && githubCache.expiresAt > Date.now()) {
    res.json(githubCache.data);
    return;
  }

  const username = process.env.GITHUB_USERNAME || 'Aakash9236';
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'aakash-portfolio-app',
  };

  try {
    const [userRes, reposRes, eventsRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, { headers }),
      fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`, { headers }),
      fetch(`https://api.github.com/users/${username}/events/public?per_page=40`, { headers }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      throw new Error(`GitHub API responded with ${userRes.status}/${reposRes.status}`);
    }

    const user = await userRes.json();
    const repos = (await reposRes.json()) as Array<{
      id: number;
      name: string;
      full_name: string;
      description: string | null;
      html_url: string;
      homepage: string | null;
      language: string | null;
      stargazers_count: number;
      forks_count: number;
      updated_at: string;
      fork: boolean;
      topics?: string[];
    }>;
    const events = eventsRes.ok ? ((await eventsRes.json()) as Array<Record<string, unknown>>) : [];

    const nonForkRepos = repos.filter((r) => !r.fork);
    const languageCounts: Record<string, number> = {};
    for (const r of nonForkRepos) {
      if (r.language) {
        languageCounts[r.language] = (languageCounts[r.language] ?? 0) + 1;
      }
    }

    const totalLangRepos = Object.values(languageCounts).reduce((a, b) => a + b, 0) || 1;
    const languages = Object.entries(languageCounts)
      .map(([name, count]) => ({
        name,
        count,
        percentage: Math.round((count / totalLangRepos) * 100),
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);

    const pinnedRepos = [...nonForkRepos]
      .sort((a, b) => b.stargazers_count - a.stargazers_count || b.forks_count - a.forks_count)
      .slice(0, 4);

    const latestRepos = [...nonForkRepos]
      .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
      .slice(0, 6);

    const payload = {
      source: 'live-github-api',
      profile: {
        login: user.login,
        name: user.name || 'Aakash Kumar Gupta',
        bio: user.bio,
        avatar_url: user.avatar_url,
        html_url: user.html_url,
        public_repos: user.public_repos,
        followers: user.followers,
        following: user.following,
      },
      pinnedRepos,
      latestRepos,
      languages,
      recentEvents: events.slice(0, 12),
      fetchedAt: new Date().toISOString(),
    };

    githubCache = { data: payload, expiresAt: Date.now() + 10 * 60 * 1000 };
    res.json(payload);
  } catch (err) {
    res.status(200).json({
      source: 'fallback-cache',
      error: err instanceof Error ? err.message : 'GitHub API unavailable',
      profile: {
        login: username,
        name: 'Aakash Kumar Gupta',
        bio: 'Software Development Engineer building production Flutter, React, Go, Node.js & PostgreSQL systems.',
        html_url: `https://github.com/${username}`,
        public_repos: 18,
        followers: 12,
        following: 15,
      },
      pinnedRepos: [
        {
          id: 1,
          name: 'ContactManagementApp',
          description: 'Android contact management app with CRUD operations and clean mobile architecture.',
          html_url: `https://github.com/${username}/ContactManagementApp`,
          language: 'Java',
          stargazers_count: 3,
          forks_count: 1,
          updated_at: new Date().toISOString(),
        },
        {
          id: 2,
          name: 'PersonalPortfolio',
          description: 'Full-stack interactive engineering portfolio with React, Motion, Three.js, Express, Prisma & PostgreSQL.',
          html_url: `https://github.com/${username}/PersonalPortfolio`,
          language: 'TypeScript',
          stargazers_count: 5,
          forks_count: 1,
          updated_at: new Date().toISOString(),
        },
      ],
      latestRepos: [],
      languages: [
        { name: 'Dart', count: 5, percentage: 30 },
        { name: 'TypeScript', count: 4, percentage: 24 },
        { name: 'Go', count: 3, percentage: 18 },
        { name: 'JavaScript', count: 3, percentage: 18 },
        { name: 'Kotlin', count: 2, percentage: 10 },
      ],
      recentEvents: [],
      fetchedAt: new Date().toISOString(),
    });
  }
});
