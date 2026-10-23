import React from 'react';
import {
  Award,
  Bot,
  Calendar,
  CheckCircle2,
  Code2,
  GraduationCap,
  Server,
  User,
  Wrench,
} from 'lucide-react';
import { coreSpecializations, profileData } from '../data/portfolioData';
import { ScrollReveal } from './ScrollReveal';
import type { Specialization } from '../types/portfolio';

const renderIcon = (iconName: Specialization['iconName']) => {
  switch (iconName) {
    case 'GraduationCap':
      return <GraduationCap className="w-5 h-5" />;
    case 'Server':
      return <Server className="w-5 h-5" />;
    case 'Bot':
      return <Bot className="w-5 h-5" />;
    case 'Code2':
      return <Code2 className="w-5 h-5" />;
  }
};

const keyStats = [
  {
    id: 'stat-exp',
    value: '2+',
    label: 'Years Experience',
    icon: <Calendar className="w-5 h-5 text-white" />,
  },
  {
    id: 'stat-devices',
    value: '60+',
    label: 'ICT Devices & 2 Labs (~50 PCs)',
    icon: <Code2 className="w-5 h-5 text-white" />,
  },
  {
    id: 'stat-projects',
    value: '6+',
    label: 'AI & Engineering Projects',
    icon: <Bot className="w-5 h-5 text-white" />,
  },
  {
    id: 'stat-certs',
    value: '12',
    label: 'NSDA, BTEB & Tech Certificates',
    icon: <Award className="w-5 h-5 text-white" />,
  },
];

export const About: React.FC = () => {
  return (
    <section
      id="about"
      style={{ borderColor: 'var(--border-subtle)' }}
      className="py-20 sm:py-24 border-b bg-theme-secondary"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Top Two-Column Layout (Matching Reference Design) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Badge, Bold Heading, Copy & Outlined Button */}
          <ScrollReveal className="lg:col-span-6 space-y-5 text-left">
            <span className="badge-theme inline-flex items-center px-3.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-widest">
              ABOUT ME
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-theme-primary leading-tight">
              IT Operations, Technical Training &amp;{' '}
              <span className="text-theme-accent">Applied AI Automation</span>
            </h2>

            <p className="text-theme-secondary text-sm sm:text-base leading-relaxed">
              {profileData.summary}
            </p>

            <p className="text-theme-secondary text-sm sm:text-base leading-relaxed">
              At <strong className="text-theme-primary font-semibold">UCEP Bangladesh</strong>, I manage two ICT laboratories (~50 computers) and support 60+ infrastructure devices, while delivering competency-based TVET courses and coordinating operations across three project sites.
            </p>

            {/* Services & Consulting Areas Pills */}
            <div className="pt-1">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-theme-accent mb-2.5">
                <Wrench className="w-3.5 h-3.5" />
                Services &amp; Consulting Areas
              </div>
              <div className="flex flex-wrap gap-1.5">
                {profileData.servicesOffered.map((service) => (
                  <span
                    key={service}
                    className="badge-theme px-2.5 py-1 rounded-md text-xs font-medium"
                  >
                    {service}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <a
                href="#experience"
                className="btn-outline-theme inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold"
              >
                <span>Learn More About Me</span>
                <User className="w-4 h-4 text-theme-accent" />
              </a>
            </div>
          </ScrollReveal>

          {/* Right Column: 2x2 Divided Statistics Grid */}
          <ScrollReveal className="lg:col-span-6" delayMs={120}>
            <div
              style={{ borderColor: 'var(--border-color)' }}
              className="grid grid-cols-1 sm:grid-cols-2 rounded-2xl border bg-theme-card overflow-hidden"
            >
              {keyStats.map((stat, idx) => {
                const borderClasses = [
                  'border-b sm:border-r',
                  'border-b',
                  'border-b sm:border-b-0 sm:border-r',
                  '',
                ][idx];

                return (
                  <div
                    key={stat.id}
                    style={{ borderColor: 'var(--border-subtle)' }}
                    className={`p-7 sm:p-8 flex items-center gap-4 ${borderClasses}`}
                  >
                    <div
                      style={{
                        background:
                          'linear-gradient(135deg, var(--accent-start), var(--accent-end))',
                      }}
                      className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-md shadow-[#6C5CE7]/25"
                    >
                      {stat.icon}
                    </div>
                    <div className="text-left">
                      <p className="text-2xl sm:text-3xl font-extrabold text-theme-primary tracking-tight">
                        {stat.value}
                      </p>
                      <p className="text-xs sm:text-sm text-theme-secondary font-medium mt-0.5">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>

        {/* Core Specializations 4-Card Grid (Preserving 100% of Specialization Content) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-2">
          {coreSpecializations.map((spec, index) => (
            <ScrollReveal key={spec.id} delayMs={index * 80} className="h-full">
              <div className="interactive-card h-full p-6 rounded-2xl flex flex-col justify-between group text-left">
                <div>
                  <div
                    style={{
                      background:
                        'linear-gradient(135deg, var(--accent-start), var(--accent-end))',
                    }}
                    className="w-11 h-11 rounded-xl text-white flex items-center justify-center shadow-md shadow-[#6C5CE7]/25 mb-4 group-hover:scale-105 transition-transform duration-200"
                  >
                    {renderIcon(spec.iconName)}
                  </div>
                  <h3 className="text-base font-bold text-theme-primary mb-2">
                    {spec.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-theme-secondary leading-relaxed mb-4">
                    {spec.description}
                  </p>
                </div>

                <ul
                  style={{ borderColor: 'var(--border-subtle)' }}
                  className="space-y-1.5 pt-3.5 border-t"
                >
                  {spec.highlights.map((item) => (
                    <li
                      key={item}
                      className="text-xs font-medium text-theme-primary flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-theme-accent shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
