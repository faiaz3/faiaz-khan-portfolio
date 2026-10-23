import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Bot,
  Code2,
  GraduationCap,
  Mail,
  MapPin,
  Network,
} from 'lucide-react';
import profileImg from '../assets/profile.jpg';
import { profileData } from '../data/portfolioData';

const techStackBadges = [
  { label: 'n8n', bg: '#FF6D5A', text: '#FFFFFF' },
  { label: 'PY', bg: '#3776AB', text: '#FFD43B' },
  { label: 'C++', bg: '#00599C', text: '#FFFFFF' },
  { label: 'API', bg: '#6C5CE7', text: '#FFFFFF' },
  { label: 'AI', bg: '#10B981', text: '#FFFFFF' },
  { label: 'NODE', bg: '#339933', text: '#FFFFFF' },
  { label: 'SQL', bg: '#F29111', text: '#FFFFFF' },
  { label: 'LAN', bg: '#0EA5E9', text: '#FFFFFF' },
];

export const Hero: React.FC = () => {
  return (
    <section
      id="top"
      style={{ borderColor: 'var(--border-subtle)' }}
      className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 overflow-hidden border-b bg-theme-primary"
    >
      {/* Subtle Ambient Purple Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 w-[38rem] h-[38rem] rounded-full blur-3xl ambient-purple-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 right-10 w-[34rem] h-[34rem] rounded-full blur-3xl ambient-purple-glow"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Badge, Greeting, Headline, Bio, CTAs & Tech Icons */}
          <div className="lg:col-span-7 space-y-6 text-left z-10">
            {/* 1. Small Uppercase Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05, ease: [0.4, 0, 0.2, 1] }}
              className="inline-flex items-center gap-2"
            >
              <span className="badge-theme inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md text-[11px] font-bold uppercase tracking-wider">
                {profileData.statusBadge}
              </span>
            </motion.div>

            {/* 2. Bold Greeting & Headline with Name Highlighted in Purple */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.4, 0, 0.2, 1] }}
              className="space-y-3"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-theme-secondary">
                <MapPin className="w-3.5 h-3.5 text-theme-accent" />
                <span>{profileData.location}</span>
                <span>•</span>
                <span>IT Trainer &amp; Officer @ UCEP Bangladesh</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-theme-primary leading-[1.12]">
                Hi, I&apos;m{' '}
                <span className="text-theme-accent">{profileData.name}</span>
                <span className="block text-2xl sm:text-3xl lg:text-[2.15rem] font-bold mt-2.5 leading-[1.22]">
                  {profileData.headline}
                </span>
              </h1>
            </motion.div>

            {/* 3. Concise Bio Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: [0.4, 0, 0.2, 1] }}
              className="text-theme-secondary text-sm sm:text-base leading-relaxed max-w-xl"
            >
              {profileData.subHeadline}
            </motion.p>

            {/* 4. Side-by-Side CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35, ease: [0.4, 0, 0.2, 1] }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <a
                href="#projects"
                className="btn-purple-gradient inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold cursor-pointer"
              >
                <span>View Projects</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="btn-outline-theme inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold cursor-pointer"
              >
                <span>Contact Me</span>
                <Mail className="w-4 h-4 text-theme-accent" />
              </a>

              <a
                href={profileData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-theme inline-flex items-center justify-center gap-1.5 px-4 py-3.5 rounded-xl text-sm font-medium"
                aria-label="LinkedIn Profile"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-4 h-4 text-theme-accent" />
              </a>
            </motion.div>

            {/* 5. Horizontal Row of Technology Stack Icons + Core Pillars */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45, ease: [0.4, 0, 0.2, 1] }}
              className="pt-4 space-y-4"
            >
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-theme-secondary mb-3">
                  Technologies &amp; Domains I Work With
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  {techStackBadges.map((tech) => (
                    <span
                      key={tech.label}
                      style={{ backgroundColor: tech.bg, color: tech.text }}
                      className="inline-flex items-center justify-center h-8 px-2.5 rounded-lg text-[11px] font-extrabold tracking-tight shadow-sm hover:-translate-y-1 transition-transform duration-200 select-none"
                    >
                      {tech.label}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 text-xs text-theme-secondary pt-1">
                <span className="badge-theme inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium">
                  <Network className="w-3.5 h-3.5" />
                  IT Operations &amp; Support (60+ Devices)
                </span>
                <span className="badge-theme inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium">
                  <Bot className="w-3.5 h-3.5" />
                  n8n, AI Agents &amp; Webhooks
                </span>
                <span className="badge-theme inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium">
                  <GraduationCap className="w-3.5 h-3.5" />
                  NSDA Level 4 Trainer &amp; Assessor
                </span>
                <span className="badge-theme inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium">
                  <Code2 className="w-3.5 h-3.5" />
                  Software &amp; Workflow Engineering
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Glowing Purple Circular Portrait + Dot Matrix + Curved Arrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="lg:col-span-5 relative flex items-center justify-center min-h-[24rem] sm:min-h-[28rem]"
          >
            {/* Decorative Top-Right Dot-Matrix Pattern */}
            <div
              aria-hidden="true"
              className="absolute top-2 right-2 sm:right-4 grid grid-cols-6 gap-2 opacity-45 pointer-events-none z-0"
            >
              {Array.from({ length: 30 }).map((_, idx) => (
                <span
                  key={idx}
                  className="w-1.5 h-1.5 rounded-full bg-[#7C5CFC]"
                />
              ))}
            </div>

            {/* Glowing Purple Circular Backdrop + Portrait */}
            <div className="relative w-72 h-72 sm:w-84 sm:h-84 flex items-center justify-center">
              {/* Outer Ambient Glow */}
              <div
                aria-hidden="true"
                style={{
                  background:
                    'radial-gradient(circle, rgba(124, 92, 252, 0.55) 0%, rgba(108, 92, 231, 0.15) 60%, transparent 75%)',
                }}
                className="absolute -inset-6 rounded-full blur-2xl pointer-events-none"
              />

              {/* Vibrant Electric Purple Circular Backdrop */}
              <div
                style={{
                  background:
                    'linear-gradient(145deg, #7C5CFC 0%, #6C5CE7 55%, #3B28A8 100%)',
                  borderColor: 'rgba(139, 120, 255, 0.45)',
                }}
                className="relative w-full h-full rounded-full overflow-hidden border-2 shadow-2xl flex items-end justify-center"
              >
                <img
                  src={profileImg}
                  alt={profileData.name}
                  className="w-full h-full object-cover object-top scale-105 transition-transform duration-500 hover:scale-110"
                />
              </div>
            </div>

            {/* Curved Looping Arrow Accent in Bottom-Left */}
            <svg
              aria-hidden="true"
              viewBox="0 0 80 90"
              fill="none"
              className="absolute bottom-6 left-1 sm:left-3 w-14 h-16 text-theme-secondary opacity-70 pointer-events-none"
            >
              <path
                d="M42 82 C 18 76, 12 46, 34 38 C 52 32, 54 56, 34 54 C 16 52, 16 26, 36 10"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
              <path
                d="M28 12 L 36 10 L 38 18"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
