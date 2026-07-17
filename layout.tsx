import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Radio Master | 瑞玛思特测控科技',
  description: 'Bilingual corporate website for Radio Master / 瑞玛思特测控科技',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
