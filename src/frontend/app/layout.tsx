
import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/frontend/components/ui/toaster"
import { cn } from '@/frontend/lib/utils';
import { ProgressProvider } from '@/frontend/hooks/use-progress';
import { Noto_Serif } from 'next/font/google';

const notoSerif = Noto_Serif({
  subsets: ['latin'],
  variable: '--font-noto-serif',
});


export const metadata: Metadata = {
  title: 'InsightsLM',
  description: 'An AI-powered learning platform.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${notoSerif.variable}`}>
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
