import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeader({ label, title, subtitle, align = 'left' }) {
  const alignment = align === 'center' ? 'items-center text-center' : 'items-start text-left';

  return (
    <div className={`flex flex-col ${alignment} gap-3 mb-12`}>
      {label && (
        <motion.div
          initial={{ opacity: 0, x: align === 'center' ? 0 : -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3"
        >
          <div className="w-8 h-px bg-gold/50" />
          <span className="font-mono-tech text-xs tracking-[0.3em] text-gold/80 uppercase">
            {label}
          </span>
          {align === 'center' && <div className="w-8 h-px bg-gold/50" />}
        </motion.div>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-steel tracking-tight uppercase"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-muted-foreground text-base md:text-lg max-w-2xl leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}