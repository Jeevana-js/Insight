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
