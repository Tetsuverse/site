import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { AboutSection } from '@/components/organism/AboutSection';

describe('AboutSection Organism', () => {
  it('deve renderizar o manifesto e os pilares da Tetsuverse', () => {
    render(<AboutSection />);

    expect(
      screen.getByRole('heading', { name: /forjados no metal, movidos por mundos/i })
    ).toBeInTheDocument();
    expect(screen.getByText('Lorem Ipsum Forge')).toBeInTheDocument();
    expect(screen.getByText('Dolor Sit Architecture')).toBeInTheDocument();
    expect(screen.getByText('Amet Connected Worlds')).toBeInTheDocument();
  });

  it('deve conter o link de retorno para o catálogo na home', () => {
    render(<AboutSection />);
    const link = screen.getByRole('link', { name: /ver jogos/i });
    expect(link).toHaveAttribute('href', '/');
  });
});
