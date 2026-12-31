import type { Metadata } from 'next';
import { Inter, Rajdhani, JetBrains_Mono } from 'next/font/google';
import { Navbar } from '@/components/organism/Navbar';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const rajdhani = Rajdhani({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'TETSUVERSE | Gamer Developer & Interactive Worlds',
  description:
    'Portal oficial da Tetsuverse. Explore nossos jogos, conecte sua conta única e mergulhe em universos forjados com precisão.',
    icons: {
    icon: '/images/brand/tetsuverse-icon.png',
    apple: '/images/brand/tetsuverse-logo.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${rajdhani.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-tetsu-bg text-tetsu-text font-sans antialiased selection:bg-tetsu-accent selection:text-tetsu-bg">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
