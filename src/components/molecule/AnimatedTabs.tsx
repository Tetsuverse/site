'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export interface TabItem {
  id: string;
  label: string;
  badge?: string | number;
  content: React.ReactNode;
}

interface AnimatedTabsProps {
  tabs: TabItem[];
  defaultTabId?: string;
  layoutId?: string;
  onTabChange?: (tabId: string) => void;
}

export function AnimatedTabs({
  tabs,
  defaultTabId,
  layoutId = 'tetsu-active-tab',
  onTabChange,
}: AnimatedTabsProps) {
  const [activeId, setActiveId] = useState<string>(defaultTabId ?? tabs[0]?.id ?? '');

  const activeTab = tabs.find((tab) => tab.id === activeId) ?? tabs[0];

  const handleSelect = (id: string) => {
    setActiveId(id);
    onTabChange?.(id);
  };

  return (
    <div className="w-full">
      {/* Barra de Navegação das Abas */}
      <div
        role="tablist"
        aria-label="Categorias"
        className="relative flex items-center gap-2 border-b border-tetsu-border overflow-x-auto no-scrollbar"
      >
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab?.id;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${tab.id}`}
              id={`tab-${tab.id}`}
              onClick={() => handleSelect(tab.id)}
              className={`relative px-5 py-3.5 font-display text-sm md:text-base font-semibold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                isActive ? 'text-tetsu-text' : 'text-tetsu-muted hover:text-tetsu-text/80'
              }`}
            >
              <span className="relative z-10 flex items-center gap-2">
                {tab.label}
                {tab.badge !== undefined && (
                  <span
                    className={`px-1.5 py-0.5 text-[10px] font-mono rounded-xs ${
                      isActive
                        ? 'bg-tetsu-accent/20 text-tetsu-accent border border-tetsu-accent/40'
                        : 'bg-tetsu-surface-elevated text-tetsu-muted'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </span>

              {/* Indicador Deslizante (estilo Kuro Games) */}
              {isActive && (
                <motion.div
                  layoutId={layoutId}
                  transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-tetsu-accent shadow-[0_0_12px_var(--color-tetsu-accent)]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Conteúdo com Transição Fluida */}
      <div className="mt-6">
        <AnimatePresence mode="wait">
          {activeTab && (
            <motion.div
              key={activeTab.id}
              role="tabpanel"
              id={`panel-${activeTab.id}`}
              aria-labelledby={`tab-${activeTab.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
            >
              {activeTab.content}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
