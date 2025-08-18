
'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Book, Bot, FileQuestion, ListTodo, GraduationCap } from 'lucide-react';
import Image from 'next/image';

const features = [
  { name: 'AI Tutor', description: 'Get instant help with your questions.', icon: Bot, href: '/dashboard/ai-tutor' },
  { name: 'Quizzes', description: 'Test your knowledge with AI quizzes.', icon: FileQuestion, href: '/dashboard/quizzes' },
  { name: 'Textbooks', description: 'Read your official textbooks online.', icon: Book, href: '/dashboard/textbooks' },
  { name: 'Homework', description: 'Get assistance with your homework.', icon: ListTodo, href: '/dashboard/homework' },
];

export default function SelectClassPage() {
  return (
    <div className="flex flex-col min-h-screen w-full bg-background text-foreground">
      <header className="flex items-center justify-between p-4 sm:p-6 border-b border-border/20 backdrop-blur-sm bg-background/50 sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-7 h-7 text-primary" />
          <h1 className="text-xl font-bold font-headline">InsightsLM</h1>
        </div>
        <Button asChild>
          <Link href="/login">Logout</Link>
        </Button>
      </header>

      <main className="flex-grow flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
        <section className="w-full max-w-6xl mx-auto py-12 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
             <div className="text-center lg:text-left">
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-headline mb-4 leading-tight">Welcome to Class 10</h2>
                 <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0">
                    Your AI-powered learning assistant for the Samacheer Kalvi curriculum is ready. Dive in and start learning smarter.
                </p>
                <Button asChild size="lg" className="rounded-full">
                  <Link href="/dashboard">
                    Explore Dashboard <ArrowRight className="ml-2" />
                  </Link>
                </Button>
            </div>
            <div className="flex justify-center">
                <Image 
                  src="https://placehold.co/600x400.png" 
                  alt="Students learning" 
                  width={600} 
                  height={400}
                  data-ai-hint="education learning"
                  className="rounded-xl shadow-2xl"
                />
            </div>
          </div>
        </section>

         <section className="w-full max-w-6xl mx-auto py-12 md:py-20">
            <h3 className="text-3xl font-bold font-headline mb-8 text-center">What you can do</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {features.map((feature) => (
                    <Card key={feature.name} className="bg-card/50 hover:bg-card/80 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                        <CardHeader className="flex-row items-center gap-4">
                             <div className="p-3 rounded-md bg-primary/20 text-primary w-fit">
                                <feature.icon className="w-6 h-6" />
                            </div>
                            <CardTitle className="font-headline text-lg">{feature.name}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-muted-foreground">{feature.description}</p>
                          <Button variant="link" asChild className="p-0 mt-4">
                            <Link href={feature.href}>
                              Get Started <ArrowRight className="ml-2"/>
                            </Link>
                          </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>
      </main>

       <footer className="text-center p-6 text-muted-foreground text-sm border-t border-border/20">
          &copy; {new Date().getFullYear()} InsightsLM. All rights reserved.
      </footer>
    </div>
  );
}
