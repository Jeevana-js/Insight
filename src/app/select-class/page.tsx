
'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, Book, BrainCircuit, FileText, ArrowRight, UserCircle, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';


const features = [
  {
    icon: BrainCircuit,
    title: 'AI Study Assistant',
    description: 'Interactive AI tutor trained on official Samacheer Kalvi textbooks for all 5 SSLC subjects'
  },
  {
    icon: FileText,
    title: 'SSLC Practice Quizzes',
    description: 'AI-generated practice questions based on your Class 10 syllabus and past exam patterns'
  },
    {
    icon: Book,
    title: 'Official Textbooks',
    description: 'Access official TN Board textbooks (2024-25) with interactive PDF viewer and search'
  },
];


export default function SelectClassPage() {
  return (
    <div className="flex flex-col min-h-screen w-full bg-background text-foreground p-4 sm:p-6 lg:p-8">
      <header className="flex justify-between items-center mb-12">
        <div className="flex items-center gap-3">
            <div className="p-2 bg-primary rounded-lg">
                <GraduationCap className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
                <h1 className="text-xl font-bold font-headline">InsightsLM</h1>
                <p className="text-sm text-muted-foreground">Class 10 SSLC • Tamil Nadu State Board</p>
            </div>
        </div>
        <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
                <Avatar>
                    <AvatarFallback>
                        <UserCircle />
                    </AvatarFallback>
                </Avatar>
                <span className="font-medium">Demo Student</span>
            </div>
            <Badge variant="secondary">2024-25 Syllabus</Badge>
        </div>
      </header>

      <main className="flex-grow flex flex-col items-center justify-center text-center">
        <section className="w-full max-w-4xl mx-auto">
            <h2 className="text-4xl sm:text-5xl font-bold font-headline mb-4">Master Class 10 SSLC with AI</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-3xl mx-auto">
                Interactive AI-powered learning platform for Tamil Nadu State Board Class 10 SSLC. Get personalized study assistance with official textbooks, generate practice quizzes, and ace your board exams.
            </p>

            <div className="flex justify-center gap-4 mb-12">
                <Badge variant="outline" className="px-4 py-1 text-sm">Official TN Textbooks</Badge>
                <Badge variant="outline" className="px-4 py-1 text-sm">SSLC Exam Ready</Badge>
                <Badge variant="outline" className="px-4 py-1 text-sm">AI-Powered</Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
                {features.map(feature => (
                    <Card key={feature.title} className="bg-card-foreground/5 text-left p-6 flex flex-col items-start hover:border-primary/50 transition-all duration-300">
                        <div className="p-3 bg-primary/20 rounded-lg mb-4">
                            <feature.icon className="w-7 h-7 text-primary" />
                        </div>
                        <h3 className="text-xl font-bold font-headline mb-2">{feature.title}</h3>
                        <p className="text-muted-foreground flex-grow">{feature.description}</p>
                    </Card>
                ))}
            </div>
        </section>

        <section className="w-full max-w-2xl mx-auto">
          <Link href="/dashboard" className="block transform transition-transform hover:scale-105">
            <Card className="w-full overflow-hidden hover:shadow-2xl hover:border-primary/50">
              <CardContent className="p-8 text-center flex flex-col items-center">
                 <h2 className="text-3xl font-bold font-headline mb-2">Welcome to Class 10</h2>
                 <p className="text-lg text-muted-foreground mb-6">
                    Access your Samacheer Kalvi Class 10 curriculum with AI-powered learning
                </p>
                <div className="p-4 bg-primary/20 rounded-xl mb-4">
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
