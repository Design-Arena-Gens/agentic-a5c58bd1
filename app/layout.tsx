import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'RAS Pre Syllabus Downloader',
  description: 'Download Rajasthan RAS Prelims syllabus PDF',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
