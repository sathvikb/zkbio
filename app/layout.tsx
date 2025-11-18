import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ZkBio - Secure Research Collaboration',
  description: 'Collaborate on research. Keep your data yours.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
