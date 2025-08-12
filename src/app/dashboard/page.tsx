import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { subjects } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="min-h-screen p-4 sm:p-6 md:p-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold font-headline text-center text-primary-foreground">
          Welcome to your Dashboard
        </h1>
        <p className="text-center text-muted-foreground mt-2">
          Select a subject to start learning.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {subjects.map((subject) => (
          <Card key={subject.slug} className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader className="flex-row items-center gap-4 space-y-0">
              <div className="p-3 rounded-full bg-primary/20 text-primary">
                <subject.icon className="w-6 h-6" />
              </div>
              <CardTitle className="font-headline text-xl">{subject.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground h-24 overflow-hidden text-ellipsis">
                {subject.textbookContent.split('\n\n')[0]}
              </p>
              <Button asChild className="mt-4 w-full">
                <Link href={`/subjects/${subject.slug}`}>
                  Go to Subject
                  <ArrowRight className="ml-2" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
