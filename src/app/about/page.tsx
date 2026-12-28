import type { Metadata } from 'next';
import { AboutSection } from '@/components/organism/AboutSection';

export const metadata: Metadata = {
  title: 'A Publisher | TETSUVERSE',
  description: 'Conheça a filosofia, engenharia e arquitetura por trás dos universos da Tetsuverse.',
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-tetsu-bg">
      <AboutSection />
    </main>
  );
}
