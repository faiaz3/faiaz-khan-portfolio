import React from 'react';
import { ArrowUp, Heart } from 'lucide-react';
import { profileData } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  return (
    <footer
      style={{
        backgroundColor: 'var(--bg-primary)',
        borderColor: 'var(--border-subtle)',
      }}
      className="border-t py-8"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-theme-secondary">
        {/* Left: Copyright Text */}
        <p>
          &copy; {CURRENT_YEAR} {profileData.name}. All rights reserved.
        </p>

        {/* Right: Credit Text + Back to Top */}
        <div className="flex items-center gap-4">
          <p className="inline-flex items-center gap-1.5">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>by {profileData.name}</span>
          </p>
          <a
            href="#top"
            aria-label="Scroll back to top"
            className="btn-outline-theme p-2 rounded-lg text-theme-primary hover:text-theme-accent"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
};
