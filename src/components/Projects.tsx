import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Bot,
  FileSpreadsheet,
  Globe,
  Image,
  Network,
  Workflow,
} from 'lucide-react';
import { featuredProjects } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { ScrollReveal } from './ScrollReveal';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';

const categories: ProjectCategory[] = [
  'All',
  'AI & Workflow Automation',
  'Networking & Infrastructure',
  'Software Engineering',
];

const renderProjectThumbnail = (project: ProjectItem, indexLabel: string) => {
  const visualConfig: Record<
    string,
    {
      gradient: string;
      accent: string;
      badge: string;
      icon: React.ReactNode;
      nodes: string[];
    }
  > = {
    'proj-linkedin-job-automation': {
      gradient: 'from-[#171233] via-[#1E1945] to-[#0D1021]',
      accent: '#7C5CFC',
      badge: 'n8n • Apify • Sheets',
      icon: <Workflow className="w-5 h-5 text-[#8B78FF]" />,
      nodes: ['Webhook', 'Apify Actor', 'Google Sheets'],
    },
    'proj-telegram-travel-agent': {
      gradient: 'from-[#0F1E36] via-[#162947] to-[#0B1324]',
      accent: '#38BDF8',
      badge: 'Telegram • AI Agent',
      icon: <Bot className="w-5 h-5 text-sky-400" />,
      nodes: ['Telegram Bot', 'LLM Agent', 'Auto-Reply'],
    },
    'proj-excel-cleaning': {
      gradient: 'from-[#0E2923] via-[#133830] to-[#091916]',
      accent: '#10B981',
      badge: 'n8n • Excel Pipeline',
      icon: <FileSpreadsheet className="w-5 h-5 text-emerald-400" />,
      nodes: ['Raw XLSX', 'Clean & Parse', 'Structured Out'],
    },
    'proj-unsplash-agent': {
      gradient: 'from-[#231438] via-[#2D1A47] to-[#120C21]',
      accent: '#A855F7',
      badge: 'REST API • Webhook',
      icon: <Image className="w-5 h-5 text-purple-400" />,
      nodes: ['Query Hook', 'Unsplash API', 'JSON Payload'],
    },
    'proj-cisco-networking': {
      gradient: 'from-[#0F243C] via-[#163252] to-[#0B1626]',
      accent: '#06B6D4',
      badge: 'Cisco Packet Tracer',
      icon: <Network className="w-5 h-5 text-cyan-400" />,
      nodes: ['Core Router', 'VLAN Switch', 'Static Subnet'],
    },
    'proj-guitar-elearning': {
      gradient: 'from-[#29152E] via-[#381C40] to-[#140B1A]',
      accent: '#EC4899',
      badge: 'Web • E-Learning',
      icon: <Globe className="w-5 h-5 text-pink-400" />,
      nodes: ['Course UI', 'Interactive Lab', 'Progress Track'],
    },
  };

  const cfg = visualConfig[project.id] ?? {
    gradient: 'from-[#171233] via-[#1E1945] to-[#0D1021]',
    accent: '#7C5CFC',
    badge: project.category,
    icon: <Workflow className="w-5 h-5 text-[#8B78FF]" />,
    nodes: project.technologies.slice(0, 3),
  };

  return (
    <div
      className={`relative h-44 w-full bg-gradient-to-br ${cfg.gradient} p-4 flex flex-col justify-between overflow-hidden border-b`}
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      {/* Decorative Glow */}
      <div
        aria-hidden="true"
        style={{ backgroundColor: cfg.accent }}
        className="pointer-events-none absolute -right-8 -bottom-8 w-32 h-32 rounded-full opacity-20 blur-2xl"
      />

      {/* Top Row: Two-Digit Index Number (01, 02, 03...) + Mini Status Pill */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="font-mono text-sm font-extrabold tracking-wider text-white/90 bg-white/10 backdrop-blur-md px-2.5 py-0.5 rounded-md border border-white/15">
          {indexLabel}
        </span>
        <span className="text-[10px] font-mono font-semibold text-white/80 bg-black/30 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
          {cfg.badge}
        </span>
      </div>

      {/* Center Simulated Dashboard / Workflow Preview */}
      <div className="relative z-10 my-auto pt-2">
        <div className="rounded-xl bg-black/35 backdrop-blur-md border border-white/10 p-3 space-y-2.5 shadow-inner">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {cfg.icon}
              <div className="space-y-1">
                <div className="h-1.5 w-20 rounded-full bg-white/40" />
                <div className="h-1 w-12 rounded-full bg-white/20" />
              </div>
            </div>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          </div>

          <div className="grid grid-cols-3 gap-1.5 pt-1">
            {cfg.nodes.map((node) => (
              <div
                key={node}
                className="px-2 py-1 rounded bg-white/5 border border-white/10 text-[9px] font-mono text-white/85 truncate text-center"
              >
                {node}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [activeDot, setActiveDot] = useState<number>(0);

  const filteredProjects =
    activeCategory === 'All'
      ? featuredProjects
      : featuredProjects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      style={{ borderColor: 'var(--border-subtle)' }}
      className="py-20 sm:py-24 border-b bg-theme-secondary"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            badge="FEATURED PROJECTS"
            title="n8n Automations, AI Agents &"
            highlightedWord="Engineering Projects"
            subtitle="Practical projects covering workflow automation, conversational AI agents, REST API integrations, Cisco networking, and web development."
            align="center"
          />
        </ScrollReveal>

        {/* Category Filter Pills */}
        <ScrollReveal delayMs={80}>
          <div
            className="flex flex-wrap items-center justify-center gap-2.5 mb-12"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(category);
                    setActiveDot(0);
                  }}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer ${
                    isActive
                      ? 'btn-purple-gradient'
                      : 'btn-outline-theme text-theme-secondary'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* 3-Column Project Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const indexNumber = String(index + 1).padStart(2, '0');
              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.6,
                    delay: (index % 3) * 0.08,
                    ease: [0.4, 0, 0.2, 1],
                  }}
                  tabIndex={0}
                  onMouseEnter={() => setActiveDot(index % 3)}
                  className="interactive-card h-full rounded-2xl overflow-hidden flex flex-col justify-between group text-left"
                >
                  <div>
                    {/* Thumbnail Visual with 01, 02, 03 Index Number */}
                    {renderProjectThumbnail(project, indexNumber)}

                    {/* Card Body */}
                    <div className="p-6 space-y-3">
                      <span className="badge-theme inline-block px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">
                        {project.category}
                      </span>

                      <h3 className="text-lg font-bold text-theme-primary group-hover:text-theme-accent transition-colors leading-snug">
                        {project.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-theme-secondary leading-relaxed">
                        {project.summary}
                      </p>

                      <div
                        style={{
                          backgroundColor: 'var(--bg-card-alt)',
                          borderColor: 'var(--border-subtle)',
                        }}
                        className="p-3 rounded-xl border text-xs text-theme-secondary leading-relaxed"
                      >
                        <strong className="text-theme-primary font-semibold">
                          Architecture &amp; Details:
                        </strong>{' '}
                        {project.problemAndApproach}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer: Tech Stack Tags + Bottom-Right "View Project →" Link */}
                  <div className="px-6 pb-6 pt-1 space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          style={{
                            backgroundColor: 'var(--bg-card-alt)',
                            borderColor: 'var(--border-subtle)',
                          }}
                          className="px-2 py-0.5 rounded text-[11px] font-mono text-theme-secondary border"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div
                      style={{ borderColor: 'var(--border-subtle)' }}
                      className="pt-3.5 border-t flex items-center justify-end"
                    >
                      <a
                        href={project.linkedinRefUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-theme-accent hover:underline group/link"
                      >
                        <span>View Project</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-1" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Centered Pagination Dots Below the Grid (Matching Reference Image) */}
        <div
          className="flex items-center justify-center gap-2.5 mt-10"
          aria-label="Project grid indicator"
        >
          {[0, 1, 2].map((dotIdx) => {
            const isCurrent = activeDot === dotIdx;
            return (
              <button
                key={dotIdx}
                type="button"
                onClick={() => setActiveDot(dotIdx)}
                aria-label={`Highlight project group ${dotIdx + 1}`}
                style={{
                  backgroundColor: isCurrent
                    ? 'var(--accent-end)'
                    : 'var(--border-color)',
                }}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  isCurrent ? 'w-6' : 'w-2.5 opacity-60 hover:opacity-100'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};
