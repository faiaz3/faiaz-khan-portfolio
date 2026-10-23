import React from 'react';

interface SectionHeadingProps {
  badge: string;
  title: string;
  highlightedWord?: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  badge,
  title,
  highlightedWord,
  subtitle,
  align = 'center',
}) => {
  const alignmentClasses =
    align === 'center'
      ? 'text-center items-center mx-auto'
      : 'text-left items-start';

  return (
    <div className={`flex flex-col max-w-3xl mb-12 ${alignmentClasses}`}>
      <span className="badge-theme inline-flex items-center px-3.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-widest mb-3.5">
        {badge}
      </span>
      <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-theme-primary leading-tight">
        {title}{' '}
        {highlightedWord && (
          <span className="text-theme-accent">{highlightedWord}</span>
        )}
      </h2>
      {subtitle && (
        <p className="mt-3.5 text-theme-secondary text-sm sm:text-base leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};
