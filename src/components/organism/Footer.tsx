import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-tetsu-border bg-[#07090C] py-12">
      <div className="mx-auto flex max-w-7xl flex-col md:flex-row items-center justify-between gap-6 px-6">
        <div className="flex items-center gap-3">
          <span className="font-display text-lg font-bold text-tetsu-accent">鉄</span>
          <span className="font-display text-base font-bold tracking-widest text-tetsu-text">
            TETSUVERSE
          </span>
          <span className="font-mono text-xs text-tetsu-muted">
            © {new Date().getFullYear()} All Rights Reserved.
          </span>
        </div>

        <div className="flex items-center gap-6 font-mono text-xs uppercase tracking-wider text-tetsu-muted">
          <Link href="/" className="hover:text-tetsu-text transition-colors">
            Catálogo
          </Link>
          <Link href="/about" className="hover:text-tetsu-text transition-colors">
            A Publisher
          </Link>
          <Link href="/login" className="hover:text-tetsu-text transition-colors">
            Tetsu ID
          </Link>
        </div>
      </div>
    </footer>
  );
}
