import Link from 'next/link';
import { Button } from '@/components/atom/Button';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-tetsu-bg flex flex-col items-center justify-center px-6 text-center pt-20">
      <span className="font-mono text-xs uppercase tracking-[0.3em] text-tetsu-accent">
        {"// Error 404 — Signal Lost"}
      </span>
      <h1 className="mt-2 font-display text-6xl md:text-8xl font-bold uppercase text-tetsu-text">
        Setor Não Encontrado
      </h1>
      <p className="mt-4 max-w-md text-sm text-tetsu-muted">
        As coordenadas informadas não correspondem a nenhum portal ativo no ecossistema Tetsuverse.
      </p>
      <Link href="/" className="mt-8">
        <Button size="lg">Retornar à Base</Button>
      </Link>
    </main>
  );
}
