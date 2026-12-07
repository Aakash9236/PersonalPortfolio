export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  featured: boolean;
  sortOrder: number;
  overview: string;
  problemStatement: string;
  solution: string;
  architecture: string;
  techStack: string[];
  features: string[];
  contributions: string[];
  challenges: string[];
  lessonsLearned: string[];
  futureImprovements: string[];
  screenshots: string[];
  videos: string[];
  liveUrl?: string | null;
  githubUrl?: string | null;
  metrics?: Record<string, string> | null;
  published: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  overview: string;
  responsibilities: string[];
  technologies: string[];
  architecture: string;
  contribution: string;
  challenges: string;
  solutions: string;
  businessImpact: string;
  sortOrder: number;
  published: boolean;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  tags: string[];
  coverImage?: string | null;
  readTime: string;
  published: boolean;
  views: number;
  createdAt: string;
}

export interface ResumeInfo {
  id: string;
  title: string;
  fileUrl: string;
  fileName: string;
  downloads: number;
  updatedAt: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage?: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}

export interface GitHubTelemetry {
  source: string;
  profile: {
    login: string;
    name: string;
    bio?: string;
    avatar_url?: string;
    html_url: string;
    public_repos: number;
    followers: number;
    following: number;
  };
  pinnedRepos: GitHubRepo[];
  latestRepos: GitHubRepo[];
  languages: Array<{ name: string; count: number; percentage: number }>;
  recentEvents: Array<{
    id?: string;
    type?: string;
    repo?: { name?: string };
    created_at?: string;
  }>;
  fetchedAt: string;
}
