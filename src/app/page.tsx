import Link from 'next/link';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { subjects, type Subject } from '@/lib/data';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <main className="flex flex-col items-center min-h-screen p-4 sm:p-8 md:p-12">
      <header className="text-center mb-12">
        <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-primary-foreground">
          Welcome to Class 10 Tutor
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Your AI-powered study partner. Select a subject to begin.
        </p>
      </header>
      
      <div className="w-full max-w-4xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {subjects.map((subject: Subject) => (
            <Link href={`/subjects/${subject.slug}`} key={subject.slug} className="group">
              <Card className="h-full transform transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl hover:bg-secondary">
                <CardHeader className="flex flex-row items-center justify-between space-y-0">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-full bg-primary/20 text-primary">
                       <subject.icon className="w-6 h-6" />
                    </div>
                    <CardTitle className="font-headline text-2xl font-semibold text-primary-foreground">
                      {subject.name}
                    </CardTitle>
                  </div>
                  <ArrowRight className="w-5 h-5 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:text-primary" />
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      <footer className="mt-16 text-center text-muted-foreground">
        <p>Powered by GenAI</p>
      </footer>
    </main>
  );
}
