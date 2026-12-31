'use client';

import { motion } from 'motion/react';
import { Anvil, Cpu, Scale, ShieldCheck, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/atom/Button';
import { useI18n } from '@/i18n/I18nProvider';

const PILLARS = [
  {
    id: '01',
    icon: Anvil,
    titleKey: 'about.pillarOneTitle',
    subtitleKey: 'about.pillarOneSubtitle',
    descriptionKey: 'about.pillarOneDescription',
  },
  {
    id: '02',
    icon: Cpu,
    titleKey: 'about.pillarTwoTitle',
    subtitleKey: 'about.pillarTwoSubtitle',
    descriptionKey: 'about.pillarTwoDescription',
  },
  {
    id: '03',
    icon: Scale,
    titleKey: 'about.pillarThreeTitle',
    subtitleKey: 'about.pillarThreeSubtitle',
    descriptionKey: 'about.pillarThreeDescription',
  },
 ] as const;

const METRICS = [
  { labelKey: 'about.coreRuntime', value: 'PURE C# // DECOUPLED' },
  { labelKey: 'about.sharedSdk', value: 'TETSUVERSE.GACHA v1.0' },
  { labelKey: 'about.accountHub', value: 'UNIFIED TETSU ID' },
 ] as const;

export function AboutSection() {
  const { t } = useI18n();
  return (
    <div className="relative overflow-hidden pt-28 pb-24">
      {/* Marca d'água monumental do Kanji 鉄 (Tetsu = Ferro/Metal) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none fixed top-24 right-[-5%] font-display text-[22rem] md:text-[32rem] font-bold leading-none text-white/2"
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
            {t('about.manifesto')}
          </span>
          <h1 className="mt-3 font-display text-5xl md:text-7xl font-bold uppercase tracking-tight text-tetsu-text leading-[0.95]">
            {t('about.headlineStart')} <span className="text-tetsu-accent">{t('about.headlineAccent')}</span>{t('about.headlineEnd')}
          </h1>
          <p className="mt-6 text-base md:text-lg text-tetsu-muted leading-relaxed">
            {t('about.introduction')}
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
              key={item.labelKey}
              className="tetsu-metal-card flex flex-col justify-between p-6 rounded-sm"
            >
              <span className="font-mono text-[11px] uppercase tracking-widest text-tetsu-muted">
                {t(item.labelKey)}
              </span>
              <span className="mt-2 font-display text-2xl font-bold tracking-wider text-tetsu-text">
                {item.value}
              </span>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Pilares da Tetsuverse com Scroll Reveal */}
      <section aria-label={t('about.pillarsLabel')} className="relative z-10 mx-auto max-w-7xl px-6 mt-24">
        <div className="mb-12">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-tetsu-accent">
            {t('about.philosophy')}
          </span>
          <h2 className="mt-1 font-display text-3xl md:text-5xl font-bold uppercase tracking-wide text-tetsu-text">
            {t('about.pillarsTitle')}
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
                    {t(pillar.subtitleKey)}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-wide text-tetsu-text">
                    {t(pillar.titleKey)}
                  </h3>
                  <p className="mt-3 text-sm text-tetsu-muted leading-relaxed">
                    {t(pillar.descriptionKey)}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-tetsu-border/60 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-tetsu-muted">
                  <ShieldCheck className="h-3.5 w-3.5 text-tetsu-accent" />
                  <span>{t('about.standard')}</span>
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
              {t('about.ctaTitle')}
            </h2>
            <p className="mt-2 text-sm md:text-base text-tetsu-muted">
              {t('about.ctaDescription')}
            </p>
          </div>
          <Link href="/">
            <Button size="lg">
              <span>{t('about.exploreGames')}</span>
              <ArrowUpRight className="h-5 w-5" />
            </Button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
