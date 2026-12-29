import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { AboutSection } from '@/components/organism/AboutSection';

describe('AboutSection Organism', () => {
  it('deve renderizar o manifesto e os pilares da Tetsuverse', () => {
    render(<AboutSection />);

    expect(
      screen.getByRole('heading', { name: /forjados no metal, movidos por estratégia/i })
    ).toBeInTheDocument();
    expect(screen.getByText('Engine First // C# Puro')).toBeInTheDocument();
    expect(screen.getByText('Core White-Label & Netcode')).toBeInTheDocument();
    expect(screen.getByText('Competitivo Sem Pay-to-Win')).toBeInTheDocument();
  });

  it('deve conter o link de retorno para o catálogo na home', () => {
    render(<AboutSection />);
    const link = screen.getByRole('link', { name: /explorar jogos/i });
    expect(link).toHaveAttribute('href', '/');
  });
});
