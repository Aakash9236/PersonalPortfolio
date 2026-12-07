import { FormEvent, useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  BarChart3,
  BookOpen,
  Briefcase,
  Database,
  FileText,
  FolderKanban,
  LogOut,
  Mail,
  Plus,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react';
import { apiUrl, fetchJson } from '../lib/api';
import type { BlogPost, Experience, Project, ResumeInfo } from '../types/portfolio';

type AdminTab = 'analytics' | 'projects' | 'experiences' | 'blogs' | 'resume' | 'contacts';

interface AnalyticsSummary {
  databaseMode: string;
  counts: {
    projects: number;
    publishedProjects: number;
    experiences: number;
    blogs: number;
    unreadMessages: number;
    totalMessages: number;
    resumeDownloads: number;
    totalPageViews: number;
    projectClicks: number;
  };
  topTargets: Array<{ target: string; count: number }>;
}

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  subject?: string | null;
  message: string;
  status: string;
  createdAt: string;
}

export function AdminPage() {
  const [token, setToken] = useState<string>(() => localStorage.getItem('akg-admin-token') || '');
  const [email, setEmail] = useState('guptaakash9236@gmail.com');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [tab, setTab] = useState<AdminTab>('analytics');
  const [statusMsg, setStatusMsg] = useState('');

  const [analytics, setAnalytics] = useState<AnalyticsSummary | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [resume, setResume] = useState<ResumeInfo | null>(null);
  const [contacts, setContacts] = useState<ContactMessage[]>([]);
  const [cloudinaryReady, setCloudinaryReady] = useState(false);

  // Forms for quick creation
  const [newProject, setNewProject] = useState({
    title: '',
    subtitle: '',
    category: 'Production Platform',
    overview: '',
    problemStatement: '',
    solution: '',
    architecture: '',
    techStack: 'Flutter, Go, PostgreSQL',
    featured: false,
    screenshots: [] as string[],
    videos: [] as string[],
  });

  const [newExp, setNewExp] = useState({
    company: '',
    role: '',
    period: '',
    location: '',
    overview: '',
    architecture: '',
    contribution: '',
    challenges: '',
    solutions: '',
    businessImpact: '',
    technologies: 'Flutter, Node.js, PostgreSQL',
  });

  const [newBlog, setNewBlog] = useState({
    title: '',
    excerpt: '',
    content: '',
    tags: 'Architecture, PostgreSQL',
    readTime: '5 min read',
  });

  const authHeaders = { Authorization: `Bearer ${token}` };

  const loadAll = useCallback(async () => {
    if (!token) return;
    try {
      const [me, sum, proj, exp, blg, res, msg] = await Promise.all([
        fetchJson<{ cloudinaryConfigured: boolean }>('/api/admin/me', { headers: authHeaders }),
        fetchJson<AnalyticsSummary>('/api/admin/analytics', { headers: authHeaders }),
        fetchJson<Project[]>('/api/admin/projects', { headers: authHeaders }),
        fetchJson<Experience[]>('/api/admin/experiences', { headers: authHeaders }),
        fetchJson<BlogPost[]>('/api/admin/blogs', { headers: authHeaders }),
        fetchJson<ResumeInfo>('/api/admin/resume', { headers: authHeaders }),
        fetchJson<ContactMessage[]>('/api/admin/contacts', { headers: authHeaders }),
      ]);
      setCloudinaryReady(me.cloudinaryConfigured);
      setAnalytics(sum);
      setProjects(proj);
      setExperiences(exp);
      setBlogs(blg);
      setResume(res);
      setContacts(msg);
    } catch {
      localStorage.removeItem('akg-admin-token');
      setToken('');
    }
  }, [token]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    try {
      const res = await fetchJson<{ token: string }>('/api/admin/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      localStorage.setItem('akg-admin-token', res.token);
      setToken(res.token);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Login failed');
    }
  };

  const logout = () => {
    localStorage.removeItem('akg-admin-token');
    setToken('');
  };

  const uploadMedia = async (file: File, kind: 'image' | 'video') => {
    const fd = new FormData();
    fd.append('file', file);
    const res = await fetch(apiUrl('/api/admin/upload'), {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: fd,
    });
    if (!res.ok) throw new Error('Upload failed');
    const data = (await res.json()) as { url: string };
    if (kind === 'image') {
      setNewProject((prev) => ({ ...prev, screenshots: [...prev.screenshots, data.url] }));
    } else {
      setNewProject((prev) => ({ ...prev, videos: [...prev.videos, data.url] }));
    }
    setStatusMsg(`Uploaded ${file.name} -> ${data.url}`);
  };

  const createProject = async (e: FormEvent) => {
    e.preventDefault();
    const slug = newProject.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    await fetchJson('/api/admin/projects', {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({
        ...newProject,
        slug: slug || `project-${Date.now()}`,
        techStack: newProject.techStack.split(',').map((s) => s.trim()).filter(Boolean),
        features: ['Production deployment', 'End-to-end architecture'],
        contributions: ['Full-stack feature ownership'],
        challenges: ['Scalability & real-time consistency'],
        lessonsLearned: ['Clean schema & error telemetry'],
        futureImprovements: ['Automated performance profiling'],
        published: true,
      }),
    });
    setStatusMsg('Project created and published.');
    setNewProject({
      title: '',
      subtitle: '',
      category: 'Production Platform',
      overview: '',
      problemStatement: '',
      solution: '',
      architecture: '',
      techStack: 'Flutter, Go, PostgreSQL',
      featured: false,
      screenshots: [],
      videos: [],
    });
    loadAll();
  };

  const toggleProjectFeatured = async (proj: Project) => {
    await fetchJson(`/api/admin/projects/${proj.id}`, {
      method: 'PUT',
      headers: authHeaders,
      body: JSON.stringify({ featured: !proj.featured }),
    });
    loadAll();
  };

  const deleteProject = async (id: string) => {
    await fetchJson(`/api/admin/projects/${id}`, { method: 'DELETE', headers: authHeaders });
    loadAll();
  };

  const createExperience = async (e: FormEvent) => {
    e.preventDefault();
    await fetchJson('/api/admin/experiences', {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({
        ...newExp,
        responsibilities: [newExp.contribution],
        technologies: newExp.technologies.split(',').map((s) => s.trim()).filter(Boolean),
        published: true,
      }),
    });
    setStatusMsg('Experience milestone saved.');
    setNewExp({
      company: '',
      role: '',
      period: '',
      location: '',
      overview: '',
      architecture: '',
      contribution: '',
      challenges: '',
      solutions: '',
      businessImpact: '',
      technologies: 'Flutter, Node.js, PostgreSQL',
    });
    loadAll();
  };

  const createBlog = async (e: FormEvent) => {
    e.preventDefault();
    const slug = newBlog.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    await fetchJson('/api/admin/blogs', {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({
        ...newBlog,
        slug: slug || `note-${Date.now()}`,
        tags: newBlog.tags.split(',').map((s) => s.trim()).filter(Boolean),
        published: true,
      }),
    });
    setStatusMsg('Engineering note published.');
    setNewBlog({ title: '', excerpt: '', content: '', tags: 'Architecture, PostgreSQL', readTime: '5 min read' });
    loadAll();
  };

  const uploadResumePdf = async (file: File) => {
    const fd = new FormData();
    fd.append('file', file);
    const res = await fetch(apiUrl('/api/admin/resume/upload'), {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: fd,
    });
    if (res.ok) {
      setStatusMsg(`Resume PDF updated: ${file.name}`);
      loadAll();
    }
  };

  if (!token) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#05060a] px-4 text-white">
        <div className="glass-panel w-full max-w-md rounded-3xl p-8">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-6 w-6 text-cyan-400" />
              <h1 className="font-display text-xl font-bold">Portfolio CMS Auth</h1>
            </div>
            <Link to="/" className="font-mono text-xs text-slate-400 hover:text-white">
              ← Portfolio
            </Link>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="mb-1 block font-mono text-xs text-slate-400">ADMIN EMAIL</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm outline-none focus:border-cyan-400"
              />
            </div>
            <div>
              <label className="mb-1 block font-mono text-xs text-slate-400">PASSWORD</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Default dev: Admin@2026!ChangeMe"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm outline-none focus:border-cyan-400"
              />
            </div>

            {authError && (
              <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-300">
                {authError}
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 py-3 text-sm font-semibold text-white"
            >
              Sign In with JWT
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#05060a] text-slate-100">
      <header className="border-b border-white/10 bg-[#0b0e16]/90 px-6 py-4 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 px-3 py-1.5 font-mono text-xs hover:border-cyan-400"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Live Site
            </Link>
            <div>
              <h1 className="font-display text-lg font-bold">Portfolio CMS &amp; Telemetry</h1>
              <div className="flex items-center gap-3 font-mono text-[11px] text-slate-400">
                <span className="inline-flex items-center gap-1 text-emerald-400">
                  <Database className="h-3 w-3" />
                  Storage: {analytics?.databaseMode || 'connecting...'}
                </span>
                <span>•</span>
                <span>Cloudinary: {cloudinaryReady ? 'Connected' : 'Local /uploads Fallback'}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 px-3.5 py-2 font-mono text-xs text-rose-300 hover:border-rose-400"
          >
            <LogOut className="h-3.5 w-3.5" />
            Logout
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-8">
        {statusMsg && (
          <div className="mb-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 font-mono text-xs text-emerald-300">
            {statusMsg}
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          {[
            { id: 'analytics', label: 'Analytics', icon: BarChart3 },
            { id: 'projects', label: `Projects (${projects.length})`, icon: FolderKanban },
            { id: 'experiences', label: `Experience (${experiences.length})`, icon: Briefcase },
            { id: 'blogs', label: `Blog (${blogs.length})`, icon: BookOpen },
            { id: 'resume', label: 'Resume PDF', icon: FileText },
            { id: 'contacts', label: `Inbox (${contacts.length})`, icon: Mail },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as AdminTab)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 font-mono text-xs transition ${
                  tab === item.id
                    ? 'bg-indigo-600 text-white'
                    : 'border border-white/10 bg-white/5 text-slate-300 hover:border-white/25'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Analytics Tab */}
        {tab === 'analytics' && analytics && (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: 'Total Page Views', value: analytics.counts.totalPageViews },
                { label: 'Case Study Opens', value: analytics.counts.projectClicks },
                { label: 'Resume Downloads', value: analytics.counts.resumeDownloads },
                { label: 'Unread Inquiries', value: analytics.counts.unreadMessages },
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-white/10 bg-[#0c0f18] p-5">
                  <div className="font-mono text-xs text-slate-400">{stat.label}</div>
                  <div className="mt-2 font-display text-3xl font-bold text-cyan-400">{stat.value}</div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0c0f18] p-6">
              <h2 className="mb-4 font-display text-base font-bold">Top Engagement Targets</h2>
              <div className="space-y-2 font-mono text-xs">
                {analytics.topTargets.map((t) => (
                  <div key={t.target} className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-2.5">
                    <span>{t.target}</span>
                    <span className="text-cyan-400">{t.count} events</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Projects CMS */}
        {tab === 'projects' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <form onSubmit={createProject} className="space-y-3 rounded-2xl border border-white/10 bg-[#0c0f18] p-6 lg:col-span-5">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold">
                <Plus className="h-4 w-4 text-cyan-400" /> Add Project Case Study
              </h2>
              <input
                required
                placeholder="Project Title"
                value={newProject.title}
                onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
              />
              <input
                required
                placeholder="Subtitle"
                value={newProject.subtitle}
                onChange={(e) => setNewProject({ ...newProject, subtitle: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
              />
              <input
                required
                placeholder="Category"
                value={newProject.category}
                onChange={(e) => setNewProject({ ...newProject, category: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
              />
              <textarea
                required
                rows={2}
                placeholder="Overview"
                value={newProject.overview}
                onChange={(e) => setNewProject({ ...newProject, overview: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
              />
              <textarea
                required
                rows={2}
                placeholder="Problem Statement"
                value={newProject.problemStatement}
                onChange={(e) => setNewProject({ ...newProject, problemStatement: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
              />
              <textarea
                required
                rows={2}
                placeholder="Solution"
                value={newProject.solution}
                onChange={(e) => setNewProject({ ...newProject, solution: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
              />
              <input
                required
                placeholder="Architecture Flow"
                value={newProject.architecture}
                onChange={(e) => setNewProject({ ...newProject, architecture: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
              />
              <input
                placeholder="Tech Stack (comma-separated)"
                value={newProject.techStack}
                onChange={(e) => setNewProject({ ...newProject, techStack: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
              />

              <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-xs">
                <label className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-dashed border-white/20 p-2.5 hover:border-cyan-400">
                  <Upload className="h-3.5 w-3.5 text-cyan-400" />
                  <span>Upload Image ({newProject.screenshots.length})</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => e.target.files?.[0] && uploadMedia(e.target.files[0], 'image')}
                  />
                </label>
                <label className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-dashed border-white/20 p-2.5 hover:border-indigo-400">
                  <Upload className="h-3.5 w-3.5 text-indigo-400" />
                  <span>Upload Video ({newProject.videos.length})</span>
                  <input
                    type="file"
                    accept="video/*"
                    className="hidden"
                    onChange={(e) => e.target.files?.[0] && uploadMedia(e.target.files[0], 'video')}
                  />
                </label>
              </div>

              <label className="flex items-center gap-2 font-mono text-xs">
                <input
                  type="checkbox"
                  checked={newProject.featured}
                  onChange={(e) => setNewProject({ ...newProject, featured: e.target.checked })}
                />
                Set as Flagship Project
              </label>

              <button type="submit" className="w-full rounded-xl bg-indigo-600 py-2.5 text-sm font-semibold">
                Save Project
              </button>
            </form>

            <div className="space-y-3 lg:col-span-7">
              {projects.map((p) => (
                <div
                  key={p.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0c0f18] p-4"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-display font-bold">{p.title}</span>
                      {p.featured && (
                        <span className="rounded bg-amber-500/20 px-2 py-0.5 font-mono text-[10px] text-amber-300">
                          FLAGSHIP
                        </span>
                      )}
                    </div>
                    <div className="mt-1 text-xs text-slate-400">{p.subtitle}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleProjectFeatured(p)}
                      className="rounded-lg border border-white/10 px-3 py-1.5 font-mono text-xs hover:border-cyan-400"
                    >
                      {p.featured ? 'Unfeature' : 'Make Flagship'}
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteProject(p.id)}
                      aria-label={`Delete ${p.title}`}
                      className="rounded-lg border border-rose-500/30 p-2 text-rose-400 hover:bg-rose-500/10"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Experience CMS */}
        {tab === 'experiences' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <form onSubmit={createExperience} className="space-y-3 rounded-2xl border border-white/10 bg-[#0c0f18] p-6 lg:col-span-5">
              <h2 className="font-display text-lg font-bold">Add Experience Milestone</h2>
              <input
                required
                placeholder="Role"
                value={newExp.role}
                onChange={(e) => setNewExp({ ...newExp, role: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
              />
              <input
                required
                placeholder="Company"
                value={newExp.company}
                onChange={(e) => setNewExp({ ...newExp, company: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  required
                  placeholder="Period"
                  value={newExp.period}
                  onChange={(e) => setNewExp({ ...newExp, period: e.target.value })}
                  className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
                />
                <input
                  required
                  placeholder="Location"
                  value={newExp.location}
                  onChange={(e) => setNewExp({ ...newExp, location: e.target.value })}
                  className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
                />
              </div>
              <textarea
                required
                rows={2}
                placeholder="Overview"
                value={newExp.overview}
                onChange={(e) => setNewExp({ ...newExp, overview: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
              />
              <input
                required
                placeholder="Architecture"
                value={newExp.architecture}
                onChange={(e) => setNewExp({ ...newExp, architecture: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
              />
              <input
                required
                placeholder="Key Contribution"
                value={newExp.contribution}
                onChange={(e) => setNewExp({ ...newExp, contribution: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
              />
              <input
                required
                placeholder="Challenges"
                value={newExp.challenges}
                onChange={(e) => setNewExp({ ...newExp, challenges: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
              />
              <input
                required
                placeholder="Solutions"
                value={newExp.solutions}
                onChange={(e) => setNewExp({ ...newExp, solutions: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
              />
              <input
                required
                placeholder="Business Impact"
                value={newExp.businessImpact}
                onChange={(e) => setNewExp({ ...newExp, businessImpact: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
              />
              <button type="submit" className="w-full rounded-xl bg-indigo-600 py-2.5 text-sm font-semibold">
                Save Experience
              </button>
            </form>

            <div className="space-y-3 lg:col-span-7">
              {experiences.map((exp) => (
                <div key={exp.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#0c0f18] p-4">
                  <div>
                    <div className="font-display font-bold">{exp.role}</div>
                    <div className="text-xs text-cyan-400">
                      {exp.company} • {exp.period}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      await fetchJson(`/api/admin/experiences/${exp.id}`, { method: 'DELETE', headers: authHeaders });
                      loadAll();
                    }}
                    className="rounded-lg border border-rose-500/30 p-2 text-rose-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Blog CMS */}
        {tab === 'blogs' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <form onSubmit={createBlog} className="space-y-3 rounded-2xl border border-white/10 bg-[#0c0f18] p-6 lg:col-span-5">
              <h2 className="font-display text-lg font-bold">Publish Engineering Note</h2>
              <input
                required
                placeholder="Article Title"
                value={newBlog.title}
                onChange={(e) => setNewBlog({ ...newBlog, title: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
              />
              <input
                required
                placeholder="Short Excerpt"
                value={newBlog.excerpt}
                onChange={(e) => setNewBlog({ ...newBlog, excerpt: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
              />
              <textarea
                required
                rows={5}
                placeholder="Article Content"
                value={newBlog.content}
                onChange={(e) => setNewBlog({ ...newBlog, content: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
              />
              <input
                placeholder="Tags (comma-separated)"
                value={newBlog.tags}
                onChange={(e) => setNewBlog({ ...newBlog, tags: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
              />
              <button type="submit" className="w-full rounded-xl bg-indigo-600 py-2.5 text-sm font-semibold">
                Publish Article
              </button>
            </form>

            <div className="space-y-3 lg:col-span-7">
              {blogs.map((b) => (
                <div key={b.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#0c0f18] p-4">
                  <div>
                    <div className="font-display font-bold">{b.title}</div>
                    <div className="text-xs text-slate-400">{b.readTime}</div>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      await fetchJson(`/api/admin/blogs/${b.id}`, { method: 'DELETE', headers: authHeaders });
                      loadAll();
                    }}
                    className="rounded-lg border border-rose-500/30 p-2 text-rose-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Resume CMS */}
        {tab === 'resume' && resume && (
          <div className="max-w-xl rounded-2xl border border-white/10 bg-[#0c0f18] p-6 space-y-4">
            <h2 className="font-display text-lg font-bold">Resume Management</h2>
            <div className="rounded-xl border border-white/10 bg-white/5 p-4 font-mono text-xs">
              <div>Active File: {resume.fileName}</div>
              <div className="mt-1 text-cyan-400">Downloads Tracked: {resume.downloads}</div>
            </div>
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-cyan-400/50 bg-cyan-500/5 p-6 font-mono text-xs hover:bg-cyan-500/10">
              <Upload className="h-4 w-4 text-cyan-400" />
              <span>Upload New Resume PDF</span>
              <input
                type="file"
                accept="application/pdf"
                className="hidden"
                onChange={(e) => e.target.files?.[0] && uploadResumePdf(e.target.files[0])}
              />
            </label>
          </div>
        )}

        {/* Contacts Inbox */}
        {tab === 'contacts' && (
          <div className="space-y-3">
            {contacts.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-[#0c0f18] p-8 text-center font-mono text-xs text-slate-400">
                No contact inquiries yet. Submissions from the portfolio contact form appear here.
              </div>
            ) : (
              contacts.map((msg) => (
                <div key={msg.id} className="rounded-2xl border border-white/10 bg-[#0c0f18] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-display font-bold">{msg.name}</span>{' '}
                      <span className="font-mono text-xs text-cyan-400">({msg.email})</span>
                    </div>
                    <select
                      value={msg.status}
                      onChange={async (e) => {
                        await fetchJson(`/api/admin/contacts/${msg.id}`, {
                          method: 'PATCH',
                          headers: authHeaders,
                          body: JSON.stringify({ status: e.target.value }),
                        });
                        loadAll();
                      }}
                      className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs"
                    >
                      <option value="unread">unread</option>
                      <option value="read">read</option>
                      <option value="archived">archived</option>
                    </select>
                  </div>
                  {msg.subject && <div className="mt-1 font-mono text-xs text-indigo-300">{msg.subject}</div>}
                  <p className="mt-2 text-sm text-slate-300">{msg.message}</p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
