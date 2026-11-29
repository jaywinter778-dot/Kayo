import type { Metadata } from 'next';
import './globals.css';
import Nav, { Footer } from '@/components/Nav';
import { StoreProvider } from '@/lib/store';
export const metadata: Metadata = {
  title: 'KAYO — Manga, Manhwa, Manhua & Novels',
  description: 'A premium digital publishing and reading platform. Cinematic, classic and novel reading modes for manga, manhwa, manhua and webnovels.',
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en"><body>
      <StoreProvider><Nav /><main className="min-h-[70vh]">{children}</main><Footer /></StoreProvider>
    </body></html>
  );
}
