import fs from 'node:fs/promises';
import path from 'node:path';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';
import {
  AnalyticsRecord,
  BlogPostRecord,
  ContactRecord,
  defaultBlogs,
  defaultExperiences,
  defaultProjects,
  defaultResume,
  ExperienceRecord,
  ProjectRecord,
  ResumeRecord,
} from '../data/defaultSeedData.js';

interface FallbackStore {
  adminUser: { id: string; email: string; name: string; passwordHash: string };
  projects: ProjectRecord[];
  experiences: ExperienceRecord[];
  blogs: BlogPostRecord[];
  resume: ResumeRecord;
  contacts: ContactRecord[];
  analytics: AnalyticsRecord[];
}

const STORE_PATH = path.resolve(process.cwd(), 'data', 'store.json');

class PortfolioRepository {
  private prisma: PrismaClient | null = null;
  public mode: 'postgresql' | 'local-json' = 'local-json';
  private store: FallbackStore | null = null;

  async init() {
    const adminEmail = process.env.ADMIN_EMAIL || 'guptaakash9236@gmail.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@2026!ChangeMe';

    try {
      const client = new PrismaClient();
      await client.$connect();
      // Probe schema availability
      await client.project.count();
      this.prisma = client;
      this.mode = 'postgresql';

      await this.ensureSeededPostgres(adminEmail, adminPassword);
      console.log('[DB] Connected to PostgreSQL via Prisma ORM');
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.warn(
        `[DB] PostgreSQL unavailable or not migrated (${message.split('\n')[0]}). Using persistent local JSON store at ${STORE_PATH}`
      );
      this.mode = 'local-json';
      await this.initLocalStore(adminEmail, adminPassword);
    }
  }

  private async ensureSeededPostgres(adminEmail: string, adminPassword: string) {
    if (!this.prisma) return;
    const existingAdmin = await this.prisma.adminUser.findUnique({ where: { email: adminEmail } });
    if (!existingAdmin) {
      const passwordHash = await bcrypt.hash(adminPassword, 10);
      await this.prisma.adminUser.create({
        data: { email: adminEmail, name: 'Aakash Kumar Gupta', passwordHash },
      });
    }

    const projectCount = await this.prisma.project.count();
    if (projectCount === 0) {
      for (const p of defaultProjects) {
        await this.prisma.project.create({
          data: {
            slug: p.slug,
            title: p.title,
            subtitle: p.subtitle,
            category: p.category,
            featured: p.featured,
            sortOrder: p.sortOrder,
            overview: p.overview,
            problemStatement: p.problemStatement,
            solution: p.solution,
            architecture: p.architecture,
            techStack: p.techStack,
            features: p.features,
            contributions: p.contributions,
            challenges: p.challenges,
            lessonsLearned: p.lessonsLearned,
            futureImprovements: p.futureImprovements,
            screenshots: p.screenshots,
            videos: p.videos,
            liveUrl: p.liveUrl ?? null,
            githubUrl: p.githubUrl ?? null,
            metrics: p.metrics ?? undefined,
            published: p.published,
          },
        });
      }
    }

    const expCount = await this.prisma.experience.count();
    if (expCount === 0) {
      for (const e of defaultExperiences) {
        await this.prisma.experience.create({
          data: {
            company: e.company,
            role: e.role,
            period: e.period,
            location: e.location,
            overview: e.overview,
            responsibilities: e.responsibilities,
            technologies: e.technologies,
            architecture: e.architecture,
            contribution: e.contribution,
            challenges: e.challenges,
            solutions: e.solutions,
            businessImpact: e.businessImpact,
            sortOrder: e.sortOrder,
            published: e.published,
          },
        });
      }
    }

    const blogCount = await this.prisma.blogPost.count();
    if (blogCount === 0) {
      for (const b of defaultBlogs) {
        await this.prisma.blogPost.create({
          data: {
            slug: b.slug,
            title: b.title,
            excerpt: b.excerpt,
            content: b.content,
            tags: b.tags,
            coverImage: b.coverImage ?? null,
            readTime: b.readTime,
            published: b.published,
            views: b.views,
          },
        });
      }
    }

    const resume = await this.prisma.resumeConfig.findUnique({ where: { id: 'active-resume' } });
    if (!resume) {
      await this.prisma.resumeConfig.create({
        data: {
          id: 'active-resume',
          title: defaultResume.title,
          fileUrl: defaultResume.fileUrl,
          fileName: defaultResume.fileName,
          downloads: 0,
        },
      });
    }
  }

  private async initLocalStore(adminEmail: string, adminPassword: string) {
    try {
      const raw = await fs.readFile(STORE_PATH, 'utf-8');
      this.store = JSON.parse(raw) as FallbackStore;
    } catch {
      const passwordHash = await bcrypt.hash(adminPassword, 10);
      this.store = {
        adminUser: {
          id: 'admin-1',
          email: adminEmail,
          name: 'Aakash Kumar Gupta',
          passwordHash,
        },
        projects: defaultProjects,
        experiences: defaultExperiences,
        blogs: defaultBlogs,
        resume: defaultResume,
        contacts: [],
        analytics: [
          {
            id: 'evt-seed-1',
            type: 'pageview',
            path: '/',
            target: 'hero',
            referrer: 'direct',
            userAgent: 'System Seed',
            createdAt: new Date().toISOString(),
          },
        ],
      };
      await this.persistLocalStore();
    }
  }

  private async persistLocalStore() {
    if (!this.store) return;
    await fs.mkdir(path.dirname(STORE_PATH), { recursive: true });
    await fs.writeFile(STORE_PATH, JSON.stringify(this.store, null, 2), 'utf-8');
  }

  async findAdminByEmail(email: string) {
    if (this.mode === 'postgresql' && this.prisma) {
      return this.prisma.adminUser.findUnique({ where: { email } });
    }
    if (this.store && this.store.adminUser.email.toLowerCase() === email.toLowerCase()) {
      return this.store.adminUser;
    }
    return null;
  }

  async getProjects(includeUnpublished = false): Promise<ProjectRecord[]> {
    if (this.mode === 'postgresql' && this.prisma) {
      const rows = await this.prisma.project.findMany({
        where: includeUnpublished ? undefined : { published: true },
        orderBy: [{ featured: 'desc' }, { sortOrder: 'asc' }, { createdAt: 'desc' }],
      });
      return rows.map((r) => ({
        ...r,
        metrics: (r.metrics as Record<string, string> | null) ?? null,
        createdAt: r.createdAt.toISOString(),
        updatedAt: r.updatedAt.toISOString(),
      }));
    }
    const list = this.store?.projects ?? [];
    return list
      .filter((p) => includeUnpublished || p.published)
      .sort((a, b) => Number(b.featured) - Number(a.featured) || a.sortOrder - b.sortOrder);
  }

  async createProject(data: Omit<ProjectRecord, 'id' | 'createdAt' | 'updatedAt'>): Promise<ProjectRecord> {
    if (this.mode === 'postgresql' && this.prisma) {
      const created = await this.prisma.project.create({
        data: {
          ...data,
          liveUrl: data.liveUrl ?? null,
          githubUrl: data.githubUrl ?? null,
          metrics: data.metrics ?? undefined,
        },
      });
      return {
        ...created,
        metrics: (created.metrics as Record<string, string> | null) ?? null,
        createdAt: created.createdAt.toISOString(),
        updatedAt: created.updatedAt.toISOString(),
      };
    }
    const now = new Date().toISOString();
    const record: ProjectRecord = {
      ...data,
      id: `proj-${Date.now()}`,
      createdAt: now,
      updatedAt: now,
    };
    this.store!.projects.unshift(record);
    await this.persistLocalStore();
    return record;
  }

  async updateProject(id: string, data: Partial<ProjectRecord>): Promise<ProjectRecord | null> {
    if (this.mode === 'postgresql' && this.prisma) {
      const updated = await this.prisma.project.update({
        where: { id },
        data: {
          ...(data.slug !== undefined && { slug: data.slug }),
          ...(data.title !== undefined && { title: data.title }),
          ...(data.subtitle !== undefined && { subtitle: data.subtitle }),
          ...(data.category !== undefined && { category: data.category }),
          ...(data.featured !== undefined && { featured: data.featured }),
          ...(data.sortOrder !== undefined && { sortOrder: data.sortOrder }),
          ...(data.overview !== undefined && { overview: data.overview }),
          ...(data.problemStatement !== undefined && { problemStatement: data.problemStatement }),
          ...(data.solution !== undefined && { solution: data.solution }),
          ...(data.architecture !== undefined && { architecture: data.architecture }),
          ...(data.techStack !== undefined && { techStack: data.techStack }),
          ...(data.features !== undefined && { features: data.features }),
          ...(data.contributions !== undefined && { contributions: data.contributions }),
          ...(data.challenges !== undefined && { challenges: data.challenges }),
          ...(data.lessonsLearned !== undefined && { lessonsLearned: data.lessonsLearned }),
          ...(data.futureImprovements !== undefined && { futureImprovements: data.futureImprovements }),
          ...(data.screenshots !== undefined && { screenshots: data.screenshots }),
          ...(data.videos !== undefined && { videos: data.videos }),
          ...(data.liveUrl !== undefined && { liveUrl: data.liveUrl }),
          ...(data.githubUrl !== undefined && { githubUrl: data.githubUrl }),
          ...(data.metrics !== undefined && { metrics: data.metrics ?? undefined }),
          ...(data.published !== undefined && { published: data.published }),
        },
      });
      return {
        ...updated,
        metrics: (updated.metrics as Record<string, string> | null) ?? null,
        createdAt: updated.createdAt.toISOString(),
        updatedAt: updated.updatedAt.toISOString(),
      };
    }
    const idx = this.store!.projects.findIndex((p) => p.id === id);
    if (idx === -1) return null;
    this.store!.projects[idx] = {
      ...this.store!.projects[idx],
      ...data,
      updatedAt: new Date().toISOString(),
    };
    await this.persistLocalStore();
    return this.store!.projects[idx];
  }

  async deleteProject(id: string): Promise<boolean> {
    if (this.mode === 'postgresql' && this.prisma) {
      await this.prisma.project.delete({ where: { id } });
      return true;
    }
    const before = this.store!.projects.length;
    this.store!.projects = this.store!.projects.filter((p) => p.id !== id);
    await this.persistLocalStore();
    return this.store!.projects.length < before;
  }

  async getExperiences(includeUnpublished = false): Promise<ExperienceRecord[]> {
    if (this.mode === 'postgresql' && this.prisma) {
      const rows = await this.prisma.experience.findMany({
        where: includeUnpublished ? undefined : { published: true },
        orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
      });
      return rows.map((r) => ({
        ...r,
        createdAt: r.createdAt.toISOString(),
        updatedAt: r.updatedAt.toISOString(),
      }));
    }
    return (this.store?.experiences ?? [])
      .filter((e) => includeUnpublished || e.published)
      .sort((a, b) => a.sortOrder - b.sortOrder);
  }

  async createExperience(data: Omit<ExperienceRecord, 'id' | 'createdAt' | 'updatedAt'>): Promise<ExperienceRecord> {
    if (this.mode === 'postgresql' && this.prisma) {
      const created = await this.prisma.experience.create({ data });
      return {
        ...created,
        createdAt: created.createdAt.toISOString(),
        updatedAt: created.updatedAt.toISOString(),
      };
    }
    const now = new Date().toISOString();
    const record: ExperienceRecord = {
      ...data,
      id: `exp-${Date.now()}`,
      createdAt: now,
      updatedAt: now,
    };
    this.store!.experiences.push(record);
    await this.persistLocalStore();
    return record;
  }

  async updateExperience(id: string, data: Partial<ExperienceRecord>): Promise<ExperienceRecord | null> {
    if (this.mode === 'postgresql' && this.prisma) {
      const updated = await this.prisma.experience.update({ where: { id }, data });
      return {
        ...updated,
        createdAt: updated.createdAt.toISOString(),
        updatedAt: updated.updatedAt.toISOString(),
      };
    }
    const idx = this.store!.experiences.findIndex((e) => e.id === id);
    if (idx === -1) return null;
    this.store!.experiences[idx] = {
      ...this.store!.experiences[idx],
      ...data,
      updatedAt: new Date().toISOString(),
    };
    await this.persistLocalStore();
    return this.store!.experiences[idx];
  }

  async deleteExperience(id: string): Promise<boolean> {
    if (this.mode === 'postgresql' && this.prisma) {
      await this.prisma.experience.delete({ where: { id } });
      return true;
    }
    const before = this.store!.experiences.length;
    this.store!.experiences = this.store!.experiences.filter((e) => e.id !== id);
    await this.persistLocalStore();
    return this.store!.experiences.length < before;
  }

  async getBlogs(includeUnpublished = false): Promise<BlogPostRecord[]> {
    if (this.mode === 'postgresql' && this.prisma) {
      const rows = await this.prisma.blogPost.findMany({
        where: includeUnpublished ? undefined : { published: true },
        orderBy: { createdAt: 'desc' },
      });
      return rows.map((r) => ({
        ...r,
        createdAt: r.createdAt.toISOString(),
        updatedAt: r.updatedAt.toISOString(),
      }));
    }
    return (this.store?.blogs ?? []).filter((b) => includeUnpublished || b.published);
  }

  async createBlog(data: Omit<BlogPostRecord, 'id' | 'views' | 'createdAt' | 'updatedAt'>): Promise<BlogPostRecord> {
    if (this.mode === 'postgresql' && this.prisma) {
      const created = await this.prisma.blogPost.create({
        data: { ...data, coverImage: data.coverImage ?? null },
      });
      return {
        ...created,
        createdAt: created.createdAt.toISOString(),
        updatedAt: created.updatedAt.toISOString(),
      };
    }
    const now = new Date().toISOString();
    const record: BlogPostRecord = {
      ...data,
      id: `blog-${Date.now()}`,
      views: 0,
      createdAt: now,
      updatedAt: now,
    };
    this.store!.blogs.unshift(record);
    await this.persistLocalStore();
    return record;
  }

  async updateBlog(id: string, data: Partial<BlogPostRecord>): Promise<BlogPostRecord | null> {
    if (this.mode === 'postgresql' && this.prisma) {
      const updated = await this.prisma.blogPost.update({ where: { id }, data });
      return {
        ...updated,
        createdAt: updated.createdAt.toISOString(),
        updatedAt: updated.updatedAt.toISOString(),
      };
    }
    const idx = this.store!.blogs.findIndex((b) => b.id === id);
    if (idx === -1) return null;
    this.store!.blogs[idx] = {
      ...this.store!.blogs[idx],
      ...data,
      updatedAt: new Date().toISOString(),
    };
    await this.persistLocalStore();
    return this.store!.blogs[idx];
  }

  async deleteBlog(id: string): Promise<boolean> {
    if (this.mode === 'postgresql' && this.prisma) {
      await this.prisma.blogPost.delete({ where: { id } });
      return true;
    }
    const before = this.store!.blogs.length;
    this.store!.blogs = this.store!.blogs.filter((b) => b.id !== id);
    await this.persistLocalStore();
    return this.store!.blogs.length < before;
  }

  async getResume(): Promise<ResumeRecord> {
    if (this.mode === 'postgresql' && this.prisma) {
      const row = await this.prisma.resumeConfig.findUnique({ where: { id: 'active-resume' } });
      if (row) {
        return { ...row, updatedAt: row.updatedAt.toISOString() };
      }
    }
    return this.store?.resume ?? defaultResume;
  }

  async updateResume(data: Partial<ResumeRecord>): Promise<ResumeRecord> {
    if (this.mode === 'postgresql' && this.prisma) {
      const updated = await this.prisma.resumeConfig.upsert({
        where: { id: 'active-resume' },
        update: {
          ...(data.title && { title: data.title }),
          ...(data.fileUrl && { fileUrl: data.fileUrl }),
          ...(data.fileName && { fileName: data.fileName }),
        },
        create: {
          id: 'active-resume',
          title: data.title ?? defaultResume.title,
          fileUrl: data.fileUrl ?? defaultResume.fileUrl,
          fileName: data.fileName ?? defaultResume.fileName,
        },
      });
      return { ...updated, updatedAt: updated.updatedAt.toISOString() };
    }
    this.store!.resume = {
      ...this.store!.resume,
      ...data,
      updatedAt: new Date().toISOString(),
    };
    await this.persistLocalStore();
    return this.store!.resume;
  }

  async incrementResumeDownloads() {
    if (this.mode === 'postgresql' && this.prisma) {
      await this.prisma.resumeConfig.update({
        where: { id: 'active-resume' },
        data: { downloads: { increment: 1 } },
      });
      return;
    }
    if (this.store) {
      this.store.resume.downloads += 1;
      await this.persistLocalStore();
    }
  }

  async createContact(data: Omit<ContactRecord, 'id' | 'status' | 'createdAt'>): Promise<ContactRecord> {
    if (this.mode === 'postgresql' && this.prisma) {
      const created = await this.prisma.contactMessage.create({ data });
      return { ...created, createdAt: created.createdAt.toISOString() };
    }
    const record: ContactRecord = {
      ...data,
      id: `msg-${Date.now()}`,
      status: 'unread',
      createdAt: new Date().toISOString(),
    };
    this.store!.contacts.unshift(record);
    await this.persistLocalStore();
    return record;
  }

  async getContacts(): Promise<ContactRecord[]> {
    if (this.mode === 'postgresql' && this.prisma) {
      const rows = await this.prisma.contactMessage.findMany({ orderBy: { createdAt: 'desc' } });
      return rows.map((r) => ({ ...r, createdAt: r.createdAt.toISOString() }));
    }
    return this.store?.contacts ?? [];
  }

  async updateContactStatus(id: string, status: string): Promise<ContactRecord | null> {
    if (this.mode === 'postgresql' && this.prisma) {
      const updated = await this.prisma.contactMessage.update({ where: { id }, data: { status } });
      return { ...updated, createdAt: updated.createdAt.toISOString() };
    }
    const item = this.store!.contacts.find((c) => c.id === id);
    if (!item) return null;
    item.status = status;
    await this.persistLocalStore();
    return item;
  }

  async trackEvent(data: Omit<AnalyticsRecord, 'id' | 'createdAt'>): Promise<void> {
    if (this.mode === 'postgresql' && this.prisma) {
      await this.prisma.analyticsEvent.create({ data });
      return;
    }
    if (this.store) {
      this.store.analytics.push({
        ...data,
        id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        createdAt: new Date().toISOString(),
      });
      if (this.store.analytics.length > 2000) {
        this.store.analytics = this.store.analytics.slice(-1500);
      }
      await this.persistLocalStore();
    }
  }

  async getAnalyticsSummary() {
    const [projects, experiences, blogs, resume, contacts] = await Promise.all([
      this.getProjects(true),
      this.getExperiences(true),
      this.getBlogs(true),
      this.getResume(),
      this.getContacts(),
    ]);

    let events: AnalyticsRecord[] = [];
    if (this.mode === 'postgresql' && this.prisma) {
      const rows = await this.prisma.analyticsEvent.findMany({
        orderBy: { createdAt: 'desc' },
        take: 1000,
      });
      events = rows.map((r) => ({ ...r, createdAt: r.createdAt.toISOString() }));
    } else {
      events = this.store?.analytics ?? [];
    }

    const totalPageViews = events.filter((e) => e.type === 'pageview').length;
    const projectClicks = events.filter((e) => e.type === 'project_open').length;

    const topTargetsMap = new Map<string, number>();
    for (const e of events) {
      if (e.target) {
        topTargetsMap.set(e.target, (topTargetsMap.get(e.target) ?? 0) + 1);
      }
    }
    const topTargets = Array.from(topTargetsMap.entries())
      .map(([target, count]) => ({ target, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);

    return {
      databaseMode: this.mode,
      counts: {
        projects: projects.length,
        publishedProjects: projects.filter((p) => p.published).length,
        experiences: experiences.length,
        blogs: blogs.length,
        unreadMessages: contacts.filter((c) => c.status === 'unread').length,
        totalMessages: contacts.length,
        resumeDownloads: resume.downloads,
        totalPageViews,
        projectClicks,
      },
      topTargets,
      recentEvents: events.slice(0, 20),
    };
  }
}

export const repo = new PortfolioRepository();
