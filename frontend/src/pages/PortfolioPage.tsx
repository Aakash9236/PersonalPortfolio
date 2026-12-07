import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AboutJourneySection } from '../components/AboutJourneySection';
import { ArchitectureSection } from '../components/ArchitectureSection';
import { BlogSection } from '../components/BlogSection';
import { ContactSection } from '../components/ContactSection';
import { ExperienceSection } from '../components/ExperienceSection';
import { GitHubSection } from '../components/GitHubSection';
import { HeroSection } from '../components/HeroSection';
import { Navbar } from '../components/Navbar';
import { Project } from '../types/portfolio';
import { ProjectsSection } from '../components/ProjectsSection';
import { SkillsBentoSection } from '../components/SkillsBentoSection';
import { BootLoader } from '../components/motion/BootLoader';
import { CustomCursor } from '../components/motion/CustomCursor';
import { LivingBackground } from '../components/motion/LivingBackground';
import { fallbackBlogs, fallbackExperiences, fallbackProjects } from '../data/fallbackPortfolio';
import { fetchJson, trackEvent } from '../lib/api';

gsap.registerPlugin(ScrollTrigger);

interface PortfolioPayload {
  projects: Project[];
  experiences: typeof fallbackExperiences;
  blogs: typeof fallbackBlogs;
}

export function PortfolioPage() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('akg-theme');
    return saved === 'light' ? 'light' : 'dark';
  });
  const [activeSection, setActiveSection] = useState('hero');
  const [projects, setProjects] = useState(fallbackProjects);
  const [experiences, setExperiences] = useState(fallbackExperiences);
  const [blogs, setBlogs] = useState(fallbackBlogs);
  const [, setBooted] = useState(false);

  const lenisRef = useRef<Lenis | null>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('akg-theme', theme);
  }, [theme]);

  useEffect(() => {
    trackEvent('pageview', '/', 'portfolio_home');
    fetchJson<PortfolioPayload>('/api/portfolio')
      .then((res) => {
        if (res.projects?.length) setProjects(res.projects);
        if (res.experiences?.length) setExperiences(res.experiences);
        if (res.blogs?.length) setBlogs(res.blogs);
      })
      .catch(() => {
        // Silently retain curated fallback data when running static-only
      });
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);
    const rafTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(rafTick);
    gsap.ticker.lagSmoothing(0);

    // Scroll progress telemetry bar
    if (progressBarRef.current) {
      gsap.to(progressBarRef.current, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      });
    }

    return () => {
      gsap.ticker.remove(rafTick);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const sectionIds = ['hero', 'about', 'skills', 'experience', 'projects', 'architecture', 'github', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -64 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="relative min-h-screen">
      <BootLoader onComplete={() => setBooted(true)} />
      <CustomCursor />
      <LivingBackground />

      {/* Precision Scroll Progress Bar */}
      <div
        ref={progressBarRef}
        aria-hidden="true"
        className="fixed left-0 right-0 top-0 z-[60] h-[2px] origin-left scale-x-0 bg-gradient-to-r from-indigo-500 via-cyan-400 to-purple-500"
      />

      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        activeSection={activeSection}
        onNavigate={scrollToSection}
      />

      <main>
        <HeroSection
          onExploreProjects={() => scrollToSection('projects')}
          onContact={() => scrollToSection('contact')}
        />
        <AboutJourneySection />
        <SkillsBentoSection />
        <ExperienceSection experiences={experiences} />
        <ProjectsSection projects={projects} />
        <ArchitectureSection />
        <GitHubSection />
        <BlogSection blogs={blogs} />
      </main>

      <ContactSection />
    </div>
  );
}
