'use client';

import { motion } from 'motion/react';
import { Anvil, Cpu, Globe, ShieldCheck, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/atom/Button';

const PILLARS = [
  {
    id: '01',
    icon: Anvil,
    title: 'Lorem Ipsum Forge',
    subtitle: 'Engenharia & Precisão',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam.',
  },
  {
    id: '02',
    icon: Cpu,
    title: 'Dolor Sit Architecture',
    subtitle: 'Tecnologia Proprietária',
    description:
      'Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit.',
  },
  {
    id: '03',
    icon: Globe,
    title: 'Amet Connected Worlds',
    subtitle: 'Ecossistema Unificado',
    description:
      'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum sed ut perspiciatis unde.',
  },
];

const METRICS = [
  { label: 'Core Engine', value: 'TETSU-CORE // v1.0' },
  { label: 'Identity System', value: 'UNIFIED TETSU ID' },
  { label: 'Headquarters', value: 'SÃO PAULO // BR' },
];

export function AboutSection() {
  return (
    <div className="relative overflow-hidden pt-28 pb-24">
      {/* Marca d'água monumental do Kanji 鉄 (Tetsu = Ferro/Metal) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none fixed top-24 right-[-5%] font-display text-[22rem] md:text-[32rem] font-bold leading-none text-white/[0.02]"
      >
        鉄
      </div>

      {/* Hero Institucional */}
      <section className="relative z-10 mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-tetsu-accent">
            {"// Manifesto da Publisher"}
          </span>
          <h1 className="mt-3 font-display text-5xl md:text-7xl font-bold uppercase tracking-tight text-tetsu-text leading-[0.95]">
            Forjados no <span className="text-tetsu-accent">Metal</span>, Movidos por Mundos
          </h1>
          <p className="mt-6 text-base md:text-lg text-tetsu-muted leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus lacinia odio vitae
            vestibulum vestibulum. Cras venenatis euismod malesuada. Nullam ac erat ante. Sed
            imperdiet, augue a hendrerit malesuada, velit nunc tristique est, nec fermentum justo
            sapien at urna.
          </p>
        </motion.div>

        {/* Faixa de Especificações Técnicas */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {METRICS.map((item) => (
            <div
              key={item.label}
              className="tetsu-metal-card flex flex-col justify-between p-6 rounded-sm"
            >
              <span className="font-mono text-[11px] uppercase tracking-widest text-tetsu-muted">
                {item.label}
              </span>
              <span className="mt-2 font-display text-2xl font-bold tracking-wider text-tetsu-text">
                {item.value}
              </span>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Pilares da Tetsuverse com Scroll Reveal */}
      <section aria-label="Pilares da Publisher" className="relative z-10 mx-auto max-w-7xl px-6 mt-24">
        <div className="mb-12">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-tetsu-accent">
            {"// Filosofia & Arquitetura"}
          </span>
          <h2 className="mt-1 font-display text-3xl md:text-5xl font-bold uppercase tracking-wide text-tetsu-text">
            Pilares de Construção
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.article
                key={pillar.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="tetsu-metal-card group relative flex flex-col justify-between p-7 rounded-sm"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="tetsu-chamfer flex h-12 w-12 items-center justify-center bg-tetsu-surface-elevated border border-tetsu-border group-hover:border-tetsu-accent transition-colors">
                      <Icon className="h-5 w-5 text-tetsu-accent" />
                    </div>
                    <span className="font-mono text-xs text-tetsu-muted">
                      SYS // {pillar.id}
                    </span>
                  </div>

                  <span className="font-mono text-[11px] uppercase tracking-widest text-tetsu-accent">
                    {pillar.subtitle}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-wide text-tetsu-text">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm text-tetsu-muted leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-tetsu-border/60 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-tetsu-muted">
                  <ShieldCheck className="h-3.5 w-3.5 text-tetsu-accent" />
                  <span>Tetsuverse Standard</span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Banner CTA Final */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 mt-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="tetsu-metal-card p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-l-4 border-l-tetsu-accent"
        >
          <div className="max-w-xl">
            <h2 className="font-display text-3xl md:text-4xl font-bold uppercase text-tetsu-text">
              Explore Nosso Catálogo
            </h2>
            <p className="mt-2 text-sm md:text-base text-tetsu-muted">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio praesent
              libero sed cursus ante dapibus diam.
            </p>
          </div>
          <Link href="/">
            <Button size="lg">
              <span>Ver Jogos</span>
              <ArrowUpRight className="h-5 w-5" />
            </Button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
