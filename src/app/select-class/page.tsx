
'use client';

import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { GraduationCap } from 'lucide-react';

export default function SelectClassPage() {
  return (
    <div className="flex flex-col min-h-screen w-full bg-background text-foreground items-center justify-center p-4 sm:p-6 lg:p-8">
      <main className="flex-grow flex flex-col items-center justify-center text-center w-full">
        <section className="w-full max-w-2xl mx-auto">
          <Link href="/dashboard" className="block">
            <Card className="w-full overflow-hidden bg-card hover:bg-card/90 transition-colors duration-300">
              <CardContent className="p-12 text-center flex flex-col items-center">
                 <h2 className="text-4xl font-bold font-headline mb-4">Welcome to Class 10</h2>
                 <p className="text-lg text-muted-foreground mb-8 max-w-md">
                    Access your Samacheer Kalvi Class 10 curriculum with AI-powered learning
                </p>
                <div className="p-4 bg-primary/20 rounded-xl">
                  <GraduationCap className="w-12 h-12 text-primary" />
                </div>
              </CardContent>
            </Card>
          </Link>
        </section>
      </main>
    </div>
  );
}
