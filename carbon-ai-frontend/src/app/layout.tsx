import type { Metadata } from 'next';
import { DemoProvider } from '@/components/DemoContext';
import AppLayout from '@/components/AppLayout';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'Carbon AI - Emission Intelligence Platform',
  description: 'AI-driven carbon emission intelligence platform for fleet operators, city planners, and sustainability teams.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <DemoProvider>
          <AppLayout>
            {children}
          </AppLayout>
        </DemoProvider>
      </body>
    </html>
  );
}
