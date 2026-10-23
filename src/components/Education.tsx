import React from 'react';
import { Award, CheckCircle2 } from 'lucide-react';
import { certificationList } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { ScrollReveal } from './ScrollReveal';

export const Education: React.FC = () => {
  const coreCerts = certificationList.filter(
    (c) => c.category === 'Core Technical & TVET'
  );
  const additionalCerts = certificationList.filter(
    (c) => c.category === 'Additional & Co-Curricular'
  );

  return (
    <section
      id="certifications"
      style={{ borderColor: 'var(--border-subtle)' }}
      className="py-20 sm:py-24 border-b bg-theme-secondary"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            badge="CERTIFICATIONS"
            title="National Certifications &"
            highlightedWord="Professional Training"
            subtitle="Accredited certifications from NSDA, BTEB, UCEP Bangladesh, Phitron, and BITM."
            align="center"
          />
        </ScrollReveal>

        <div className="space-y-10 text-left">
          {/* Core Technical, NSDA & BTEB Certifications */}
          <div>
            <ScrollReveal>
              <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-theme-accent flex items-center gap-2 mb-5">
                <Award className="w-4 h-4" />
                Core Technical, NSDA &amp; BTEB Certifications ({coreCerts.length})
              </h3>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {coreCerts.map((cert, index) => (
                <ScrollReveal key={cert.id} delayMs={(index % 3) * 70} className="h-full">
                  <div className="interactive-card h-full p-5 sm:p-6 rounded-2xl flex flex-col justify-between group">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5 text-[11px] font-mono text-theme-secondary">
                        <span className="text-theme-accent font-semibold">
                          Issued: {cert.issued}
                        </span>
                        {cert.expiry && <span>Exp: {cert.expiry}</span>}
                      </div>

                      <h4 className="text-sm sm:text-base font-bold text-theme-primary group-hover:text-theme-accent transition-colors mb-1.5">
                        {cert.title}
                      </h4>

                      <p className="text-xs font-medium text-theme-secondary mb-3.5 flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-theme-accent shrink-0 mt-0.5" />
                        <span>{cert.issuer}</span>
                      </p>
                    </div>

                    {cert.focusTopics && (
                      <div
                        style={{ borderColor: 'var(--border-subtle)' }}
                        className="flex flex-wrap gap-1.5 pt-3 border-t"
                      >
                        {cert.focusTopics.map((topic) => (
                          <span
                            key={topic}
                            style={{
                              backgroundColor: 'var(--bg-card-alt)',
                              borderColor: 'var(--border-subtle)',
                            }}
                            className="px-2 py-0.5 rounded text-[11px] text-theme-secondary border"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Additional & Co-Curricular Certificates */}
          <div>
            <ScrollReveal>
              <h3 className="text-xs font-bold uppercase tracking-wider text-theme-secondary mb-4">
                Additional Training, Communication &amp; Co-Curricular Certificates
              </h3>
            </ScrollReveal>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {additionalCerts.map((cert, index) => (
                <ScrollReveal key={cert.id} delayMs={index * 70} className="h-full">
                  <div className="interactive-card h-full p-4 sm:p-5 rounded-xl flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] font-mono text-theme-accent font-semibold">
                        {cert.issued}
                      </span>
                      <h4 className="text-xs sm:text-sm font-bold text-theme-primary mt-1">
                        {cert.title}
                      </h4>
                    </div>
                    <p className="text-xs text-theme-secondary mt-2">{cert.issuer}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
