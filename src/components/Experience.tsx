import React from 'react';
import { Briefcase, Award, MapPin, CheckCircle2 } from 'lucide-react';
import { experienceList } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { ScrollReveal } from './ScrollReveal';

export const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      style={{ borderColor: 'var(--border-subtle)' }}
      className="py-20 sm:py-24 border-b bg-theme-primary"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            badge="EXPERIENCE"
            title="IT Operations, Infrastructure &"
            highlightedWord="Technical Training"
            subtitle="Hands-on experience across accredited TVET instruction, multi-site ICT infrastructure management, network administration, and procurement operations."
            align="center"
          />
        </ScrollReveal>

        {/* Primary Work Experience Timeline */}
        <div
          style={{ borderColor: 'var(--border-color)' }}
          className="relative border-l-2 ml-3 sm:ml-6 pl-6 sm:pl-10 space-y-10"
        >
          {experienceList.map((exp, index) => (
            <ScrollReveal key={exp.id} delayMs={index * 100}>
              <div className="relative group text-left">
                {/* Timeline Dot */}
                <span
                  style={{
                    backgroundColor: 'var(--bg-primary)',
                    borderColor: 'var(--accent-end)',
                  }}
                  className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full border-2 group-hover:scale-125 transition-all duration-200"
                />

                <div className="interactive-card p-6 sm:p-8 rounded-2xl">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-theme-accent">
                        {exp.focusArea}
                      </span>
                      <h3 className="text-xl font-bold text-theme-primary mt-0.5">
                        {exp.role}
                      </h3>
                    </div>

                    <span className="badge-theme inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider shrink-0 self-start sm:self-center">
                      <Award className="w-3.5 h-3.5 text-theme-accent" />
                      {exp.durationBadge}
                    </span>
                  </div>

                  {/* Organization & Location */}
                  <div
                    style={{ borderColor: 'var(--border-subtle)' }}
                    className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-theme-secondary mb-5 pb-4 border-b"
                  >
                    <span className="inline-flex items-center gap-1.5 font-semibold text-theme-primary">
                      <Briefcase className="w-4 h-4 text-theme-accent" />
                      {exp.organization}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-theme-accent" />
                      {exp.location}
                    </span>
                  </div>

                  {/* Action-Verb Responsibilities */}
                  <ul className="space-y-3">
                    {exp.responsibilities.map((item, idx) => (
                      <li
                        key={idx}
                        className="text-sm text-theme-secondary flex items-start gap-2.5 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-theme-accent shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
