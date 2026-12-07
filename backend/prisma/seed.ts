import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';
import {
  defaultBlogs,
  defaultExperiences,
  defaultProjects,
  defaultResume,
} from '../src/data/defaultSeedData.js';

const prisma = new PrismaClient();

async function main() {
  const email = process.env.ADMIN_EMAIL || 'guptaakash9236@gmail.com';
  const password = process.env.ADMIN_PASSWORD || 'Admin@2026!ChangeMe';
  const passwordHash = await bcrypt.hash(password, 10);

  await prisma.adminUser.upsert({
    where: { email },
    update: {},
    create: { email, name: 'Aakash Kumar Gupta', passwordHash },
  });

  for (const p of defaultProjects) {
    await prisma.project.upsert({
      where: { slug: p.slug },
      update: {},
      create: {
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

  const expCount = await prisma.experience.count();
  if (expCount === 0) {
    for (const e of defaultExperiences) {
      await prisma.experience.create({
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

  for (const b of defaultBlogs) {
    await prisma.blogPost.upsert({
      where: { slug: b.slug },
      update: {},
      create: {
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

  await prisma.resumeConfig.upsert({
    where: { id: 'active-resume' },
    update: {},
    create: {
      id: 'active-resume',
      title: defaultResume.title,
      fileUrl: defaultResume.fileUrl,
      fileName: defaultResume.fileName,
    },
  });

  console.log('Seed completed successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
