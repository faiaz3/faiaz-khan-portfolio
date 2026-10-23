import React, { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Mail,
  MapPin,
  Phone,
  Quote,
  Send,
} from 'lucide-react';
import profileImg from '../assets/profile.jpg';
import { profileData } from '../data/portfolioData';
import { ScrollReveal } from './ScrollReveal';

export const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [showForm, setShowForm] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'AI & Workflow Automation',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      style={{ borderColor: 'var(--border-subtle)' }}
      className="py-20 sm:py-24 bg-theme-primary border-b"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* 3-Column Reference Layout: Collaboration Prompt + Quote Card + Follow/Contact Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch text-left">
          {/* Column 1 (Left): Collaboration Prompt & Solid Purple Button */}
          <ScrollReveal className="lg:col-span-4 flex flex-col justify-between space-y-5">
            <div className="space-y-3.5">
              <span className="badge-theme inline-flex items-center px-3 py-1 rounded-md text-[11px] font-bold uppercase tracking-widest">
                LET&apos;S WORK TOGETHER
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-theme-primary">
                Have a project or role in mind?
              </h2>
              <p className="text-xs sm:text-sm text-theme-secondary leading-relaxed">
                Seeking opportunities in AI Engineering, IT Support, Network Administration, IT Operations, or Technical Training. Feel free to reach out directly via email, phone, or LinkedIn.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="#contact-form"
                onClick={() => setShowForm(true)}
                className="btn-purple-gradient inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold"
              >
                <span>Get In Touch</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </ScrollReveal>

          {/* Column 2 (Center): Bordered Quote / Professional Highlight Card */}
          <ScrollReveal className="lg:col-span-5" delayMs={100}>
            <div className="interactive-card h-full p-6 sm:p-7 rounded-2xl flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <Quote className="w-8 h-8 text-theme-accent opacity-85" />
                <p className="text-xs sm:text-sm text-theme-secondary leading-relaxed">
                  &ldquo;{profileData.summary}&rdquo;
                </p>
              </div>

              <div
                style={{ borderColor: 'var(--border-subtle)' }}
                className="flex items-center gap-3.5 pt-4 border-t"
              >
                <img
                  src={profileImg}
                  alt={profileData.name}
                  className="w-11 h-11 rounded-full object-cover object-top border border-[#7C5CFC]/50 shrink-0"
                />
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-theme-primary truncate">
                    {profileData.name}
                  </h3>
                  <p className="text-xs text-theme-secondary truncate">
                    IT Trainer &amp; Officer, UCEP Bangladesh
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Column 3 (Right): Social Icon Links + Email, Phone & Location with Purple Icons */}
          <ScrollReveal className="lg:col-span-3 flex flex-col justify-between space-y-5" delayMs={180}>
            <div className="space-y-4">
              <span className="badge-theme inline-flex items-center px-3 py-1 rounded-md text-[11px] font-bold uppercase tracking-widest">
                FOLLOW &amp; CONNECT
              </span>

              {/* Social & Direct Action Icon Buttons */}
              <div className="flex items-center gap-2.5 pt-1">
                <a
                  href={profileData.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  title={profileData.linkedinHandle}
                  className="btn-outline-theme w-10 h-10 rounded-xl flex items-center justify-center text-theme-primary hover:text-theme-accent"
                >
                  <Globe className="w-4 h-4 text-theme-accent" />
                </a>
                <a
                  href={`mailto:${profileData.email}`}
                  aria-label="Send Email"
                  title={profileData.email}
                  className="btn-outline-theme w-10 h-10 rounded-xl flex items-center justify-center text-theme-primary hover:text-theme-accent"
                >
                  <Mail className="w-4 h-4 text-theme-accent" />
                </a>
                <a
                  href={`tel:${profileData.phones[0].replace(/\s+/g, '')}`}
                  aria-label="Call Phone"
                  title={profileData.phones[0]}
                  className="btn-outline-theme w-10 h-10 rounded-xl flex items-center justify-center text-theme-primary hover:text-theme-accent"
                >
                  <Phone className="w-4 h-4 text-theme-accent" />
                </a>
              </div>

              {/* Contact Details with Purple Icons */}
              <div className="space-y-3 pt-2">
                <a
                  href={`mailto:${profileData.email}`}
                  className="flex items-center gap-3 text-xs sm:text-sm text-theme-secondary hover:text-theme-primary group"
                >
                  <Mail className="w-4 h-4 text-theme-accent shrink-0" />
                  <span className="truncate font-mono">{profileData.email}</span>
                </a>

                {profileData.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-3 text-xs sm:text-sm text-theme-secondary hover:text-theme-primary"
                  >
                    <Phone className="w-4 h-4 text-theme-accent shrink-0" />
                    <span className="font-mono">{phone}</span>
                  </a>
                ))}

                <div className="flex items-start gap-3 text-xs sm:text-sm text-theme-secondary">
                  <MapPin className="w-4 h-4 text-theme-accent shrink-0 mt-0.5" />
                  <div>
                    <span>{profileData.location}</span>
                    <p className="text-[11px] opacity-75">
                      {profileData.linkedinHandle}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Interactive Direct Message Form */}
        {showForm && (
          <ScrollReveal delayMs={120}>
            <div
              id="contact-form"
              className="interactive-card p-6 sm:p-8 rounded-2xl max-w-3xl mx-auto"
            >
              <div className="flex items-center justify-between gap-4 mb-6 text-left">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-theme-primary">
                    Send a Direct Message to {profileData.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-theme-secondary mt-0.5">
                    Fill out the details below to compose a message directly to{' '}
                    <span className="text-theme-accent font-mono">
                      {profileData.email}
                    </span>
                  </p>
                </div>
              </div>

              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full badge-theme flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6 text-theme-accent" />
                  </div>
                  <h4 className="text-xl font-bold text-theme-primary">
                    Ready to Send via Your Email Client
                  </h4>
                  <p className="text-sm text-theme-secondary max-w-md mx-auto">
                    Click below to open this message directly in your email client addressed to{' '}
                    <span className="text-theme-accent font-mono">
                      {profileData.email}
                    </span>
                    , or edit your message.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={`mailto:${profileData.email}?subject=${encodeURIComponent(
                        `${formData.subject} — from ${formData.name}`
                      )}&body=${encodeURIComponent(
                        `${formData.message}\n\nFrom: ${formData.name} (${formData.email})`
                      )}`}
                      className="btn-purple-gradient px-5 py-2.5 rounded-xl text-xs font-semibold"
                    >
                      Open in Email App
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="btn-outline-theme px-4 py-2.5 rounded-xl text-xs font-semibold cursor-pointer"
                    >
                      Edit Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-left">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs font-semibold text-theme-primary mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="Your Name"
                        style={{
                          backgroundColor: 'var(--bg-card-alt)',
                          borderColor: 'var(--border-color)',
                          color: 'var(--text-primary)',
                        }}
                        className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-[#7C5CFC]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold text-theme-primary mb-1.5"
                      >
                        Your Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="you@company.com"
                        style={{
                          backgroundColor: 'var(--bg-card-alt)',
                          borderColor: 'var(--border-color)',
                          color: 'var(--text-primary)',
                        }}
                        className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-[#7C5CFC]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-xs font-semibold text-theme-primary mb-1.5"
                    >
                      Inquiry Area
                    </label>
                    <select
                      id="subject"
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      style={{
                        backgroundColor: 'var(--bg-card-alt)',
                        borderColor: 'var(--border-color)',
                        color: 'var(--text-primary)',
                      }}
                      className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-[#7C5CFC]"
                    >
                      <option value="AI & Workflow Automation">
                        AI Engineering &amp; n8n Workflow Automation
                      </option>
                      <option value="IT Support & Network Administration">
                        IT Support, Network Administration &amp; IT Operations
                      </option>
                      <option value="Technical Training & TVET Consultation">
                        Technical Training &amp; CBT&amp;A / CBLM Consultation
                      </option>
                      <option value="Software Development Opportunity">
                        Software Engineering Opportunity
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold text-theme-primary mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Hello Faiaz, I'd like to discuss a role or automation project..."
                      style={{
                        backgroundColor: 'var(--bg-card-alt)',
                        borderColor: 'var(--border-color)',
                        color: 'var(--text-primary)',
                      }}
                      className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-[#7C5CFC] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-purple-gradient w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Prepare Message</span>
                  </button>
                </form>
              )}
            </div>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
};
