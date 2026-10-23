import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Briefcase,
  Globe,
  GraduationCap,
  Network,
  Terminal,
  Workflow,
} from 'lucide-react';
import { skillGroups } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { ScrollReveal } from './ScrollReveal';
import type { SkillGroup } from '../types/portfolio';

const getCategoryIcon = (iconName: SkillGroup['iconName']) => {
  switch (iconName) {
    case 'Network':
      return <Network className="w-4 h-4 text-white" />;
    case 'GraduationCap':
      return <GraduationCap className="w-4 h-4 text-white" />;
    case 'Workflow':
      return <Workflow className="w-4 h-4 text-white" />;
    case 'Terminal':
      return <Terminal className="w-4 h-4 text-white" />;
    case 'Briefcase':
      return <Briefcase className="w-4 h-4 text-white" />;
    case 'Globe':
      return <Globe className="w-4 h-4 text-white" />;
  }
};

// Deterministic proficiency percentages & badge colors for Faiaz Khan's skills
const skillMetaMap: Record<string, { percent: number; badgeBg: string; shortCode: string }> = {
  'n8n Automation': { percent: 95, badgeBg: '#FF6D5A', shortCode: 'n8n' },
  'AI Agents (Telegram / WhatsApp)': { percent: 92, badgeBg: '#0088CC', shortCode: 'BOT' },
  'Prompt Engineering': { percent: 90, badgeBg: '#10B981', shortCode: 'AI' },
  'REST APIs & Webhooks': { percent: 92, badgeBg: '#6C5CE7', shortCode: 'API' },
  'Gemini, Claude, ChatGPT & OpenRouter': { percent: 90, badgeBg: '#8B5CF6', shortCode: 'LLM' },
  'Apify & JSON Processing': { percent: 88, badgeBg: '#F59E0B', shortCode: 'JSN' },
  'LAN/WAN, Routers & Switches': { percent: 95, badgeBg: '#0EA5E9', shortCode: 'LAN' },
  'Static IP, Subnetting & Gateways': { percent: 92, badgeBg: '#0284C7', shortCode: 'IP' },
  'Cisco Packet Tracer': { percent: 90, badgeBg: '#1BA0D7', shortCode: 'CPT' },
  'Hardware & OS Troubleshooting': { percent: 96, badgeBg: '#3B82F6', shortCode: 'SYS' },
  'Backup, Recovery & Security': { percent: 90, badgeBg: '#14B8A6', shortCode: 'SEC' },
  'IT Asset & Inventory Control': { percent: 95, badgeBg: '#6366F1', shortCode: 'INV' },
  'CBT&A Training & Assessment': { percent: 96, badgeBg: '#7C5CFC', shortCode: 'CBT' },
  'Curriculum (CBC) & CBLM Design': { percent: 92, badgeBg: '#9333EA', shortCode: 'CBC' },
  'ICT Lab Management': { percent: 95, badgeBg: '#2563EB', shortCode: 'LAB' },
  'MIS & Multi-Site Coordination': { percent: 90, badgeBg: '#4F46E5', shortCode: 'MIS' },
  'IT Procurement Lifecycle': { percent: 94, badgeBg: '#059669', shortCode: 'PRC' },
  'Python, C & C++': { percent: 85, badgeBg: '#3776AB', shortCode: 'PY' },
  'Node.js': { percent: 80, badgeBg: '#339933', shortCode: 'JS' },
  'OOP & Data Structures': { percent: 85, badgeBg: '#00599C', shortCode: 'DSA' },
  'MySQL Databases': { percent: 85, badgeBg: '#F29111', shortCode: 'SQL' },
  'Systems Design & SDLC': { percent: 82, badgeBg: '#64748B', shortCode: 'SYS' },
  'Microsoft 365': { percent: 95, badgeBg: '#D83B01', shortCode: 'M365' },
  'Excel Automation & Macros': { percent: 92, badgeBg: '#107C41', shortCode: 'XLS' },
  'Google Workspace': { percent: 94, badgeBg: '#4285F4', shortCode: 'GWS' },
  'TeamViewer, AnyDesk & Zoom': { percent: 95, badgeBg: '#0E8EE9', shortCode: 'RMT' },
  'SEO & SEM': { percent: 85, badgeBg: '#EC4899', shortCode: 'SEO' },
  'SEMrush & Ubersuggest': { percent: 82, badgeBg: '#FF642D', shortCode: 'SEM' },
  'WordPress': { percent: 85, badgeBg: '#21759B', shortCode: 'WP' },
  'Photoshop & Illustrator': { percent: 84, badgeBg: '#31A8FF', shortCode: 'PS' },
};

export const Skills: React.FC = () => {
  const [selectedGroupId, setSelectedGroupId] = useState<string>('all');

  const displayedGroups =
    selectedGroupId === 'all'
      ? skillGroups
      : skillGroups.filter((g) => g.id === selectedGroupId);

  const flatSkills = displayedGroups.flatMap((group) =>
    group.skills.map((skill) => ({
      skill,
      category: group.category,
      meta: skillMetaMap[skill] ?? {
        percent: 88,
        badgeBg: '#6C5CE7',
        shortCode: skill.slice(0, 3).toUpperCase(),
      },
    }))
  );

  return (
    <section
      id="skills"
      style={{ borderColor: 'var(--border-subtle)' }}
      className="py-20 sm:py-24 border-b bg-theme-primary"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            badge="MY SKILLS"
            title="Technologies & Competencies"
            highlightedWord="I Master"
            subtitle="Focused capabilities across AI workflow automation, IT infrastructure administration, technical training, and software development."
            align="center"
          />
        </ScrollReveal>

        {/* Category Filter Tabs (Preserving all 6 skillGroups titles & subtitles) */}
        <ScrollReveal delayMs={80}>
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
            <button
              type="button"
              onClick={() => setSelectedGroupId('all')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
                selectedGroupId === 'all'
                  ? 'btn-purple-gradient'
                  : 'btn-outline-theme text-theme-secondary'
              }`}
            >
              All Skills ({skillGroups.reduce((acc, g) => acc + g.skills.length, 0)})
            </button>
            {skillGroups.map((group) => {
              const isActive = selectedGroupId === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setSelectedGroupId(group.id)}
                  title={group.subtitle}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
                    isActive
                      ? 'btn-purple-gradient'
                      : 'btn-outline-theme text-theme-secondary'
                  }`}
                >
                  <span
                    style={{
                      background:
                        'linear-gradient(135deg, var(--accent-start), var(--accent-end))',
                    }}
                    className="w-5 h-5 rounded-md flex items-center justify-center shrink-0"
                  >
                    {getCategoryIcon(group.iconName)}
                  </span>
                  <span>{group.category}</span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* 3-Column Grid of Animated Skill Progress Bars (Matching Reference Design) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
          {flatSkills.map((item, idx) => (
            <ScrollReveal key={item.skill} delayMs={(idx % 6) * 50}>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      style={{ backgroundColor: item.meta.badgeBg }}
                      className="w-6 h-6 rounded-md text-[10px] font-extrabold text-white flex items-center justify-center shrink-0 shadow-sm"
                    >
                      {item.meta.shortCode}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-theme-primary truncate">
                      {item.skill}
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-theme-secondary shrink-0">
                    {item.meta.percent}%
                  </span>
                </div>

                {/* Progress Bar Track & Animated Purple Fill */}
                <div
                  style={{ backgroundColor: 'var(--progress-track)' }}
                  className="w-full h-2 rounded-full overflow-hidden"
                >
                  <motion.div
                    initial={{ width: '0%' }}
                    whileInView={{ width: `${item.meta.percent}%` }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 1.0,
                      delay: (idx % 6) * 0.06,
                      ease: [0.4, 0, 0.2, 1],
                    }}
                    style={{
                      background:
                        'linear-gradient(90deg, var(--accent-start) 0%, var(--accent-end) 100%)',
                    }}
                    className="h-full rounded-full"
                  />
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
