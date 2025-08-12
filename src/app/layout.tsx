import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { cn } from '@/lib/utils';
import { ProgressProvider } from '@/hooks/use-progress';

export const metadata: Metadata = {
  title: 'Class 10 Tutor',
  description: 'An AI-powered tutor for Class 10 students.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet"></link>
      </head>
      <body className={cn("font-body antialiased", "min-h-screen")}>
        <ProgressProvider>
          {children}
        </ProgressProvider>
        <Toaster />
      </body>
    </html>
  );
}
