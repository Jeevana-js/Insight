import Link from 'next/link';
import { subjects } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="min-h-screen p-4 sm:p-6 md:p-8">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold font-headline">
          Welcome to your Class 10 Tutor
        </h1>
        <p className="mt-2 text-muted-foreground">
          Select a subject to start learning
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {subjects.map((subject) => (
          <Link href={`/subjects/${subject.slug}`} key={subject.slug} className="group">
            <Card className="h-full transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1 hover:border-primary">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-primary/10 text-primary">
                    <subject.icon className="w-8 h-8" />
                  </div>
                  <CardTitle className="font-headline text-2xl">{subject.name}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Explore chapters, get help from an AI tutor, and test your knowledge.
                </p>
                <div className="flex items-center justify-end text-primary group-hover:underline">
                  Start Learning <ArrowRight className="ml-2 w-4 h-4" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
