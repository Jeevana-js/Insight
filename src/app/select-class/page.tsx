
'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Book, Bot, FileQuestion, ListTodo } from 'lucide-react';

const features = [
  { name: 'AI Tutor', icon: Bot, href: '/dashboard/ai-tutor' },
  { name: 'Quizzes', icon: FileQuestion, href: '/dashboard/quizzes' },
  { name: 'Textbooks', icon: Book, href: '/dashboard/textbooks' },
  { name: 'Homework', icon: ListTodo, href: '/dashboard/homework' },
];

export default function SelectClassPage() {
  return (
    <div className="flex flex-col min-h-screen w-full bg-background text-foreground">
      <header className="flex items-center justify-between p-4 sm:p-6 border-b">
        <div className="flex items-center gap-2">
          <Book className="w-6 h-6 text-primary" />
          <h1 className="text-xl font-bold font-headline">Class 10 Tutor</h1>
        </div>
        <Button asChild>
          <Link href="/login">Logout</Link>
        </Button>
      </header>

      <main className="flex-grow flex flex-col items-center justify-center text-center p-4 sm:p-6 lg:p-8">
        <section className="w-full max-w-4xl mx-auto">
          <Card className="w-full overflow-hidden bg-card/50">
             <CardContent className="p-8 sm:p-12 text-center">
                 <h2 className="text-4xl sm:text-5xl font-bold font-headline mb-4">Welcome to Class 10</h2>
                 <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                    Your AI-powered learning assistant for the Samacheer Kalvi curriculum is ready.
                </p>
                <Button asChild size="lg">
                  <Link href="/dashboard">
                    Explore Dashboard <ArrowRight className="ml-2" />
                  </Link>
                </Button>
            </CardContent>
          </Card>
        </section>

         <section className="w-full max-w-4xl mx-auto mt-12">
            <h3 className="text-2xl font-bold font-headline mb-6">What you can do</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {features.map((feature) => (
                    <Link href={feature.href} key={feature.name}>
                        <Card className="text-left h-full hover:bg-card/80 transition-colors">
                            <CardHeader>
                                <div className="p-3 rounded-md bg-primary/20 text-primary w-fit mb-2">
                                    <feature.icon className="w-6 h-6" />
                                </div>
                                <CardTitle className="font-headline text-lg">{feature.name}</CardTitle>
                            </CardHeader>
                        </Card>
                    </Link>
                ))}
            </div>
        </section>
      </main>

       <footer className="text-center p-4 text-muted-foreground text-sm border-t">
          &copy; {new Date().getFullYear()} Class 10 Tutor. All rights reserved.
      </footer>
    </div>
  );
}
