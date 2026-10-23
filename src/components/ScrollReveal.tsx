import React from 'react';
import { motion } from 'motion/react';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  direction?: 'up' | 'left' | 'right' | 'none';
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  delayMs = 0,
  direction = 'up',
}) => {
  const initialOffset =
    direction === 'up'
      ? { opacity: 0, y: 20, x: 0 }
      : direction === 'left'
      ? { opacity: 0, x: -20, y: 0 }
      : direction === 'right'
      ? { opacity: 0, x: 20, y: 0 }
      : { opacity: 0, x: 0, y: 0 };

  return (
    <motion.div
      initial={initialOffset}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.12, margin: '0px 0px -30px 0px' }}
      transition={{
        duration: 0.6,
        delay: delayMs / 1000,
        ease: [0.4, 0, 0.2, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
