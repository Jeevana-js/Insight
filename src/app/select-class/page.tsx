
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BrainCircuit, Zap, BookOpen, GraduationCap, Book, Star, User } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';


export default function SelectClassPage() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      <div className="max-w-7xl mx-auto p-4 sm:p-6 md:p-8">
        <header className="flex justify-between items-center mb-20">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-600">
                <GraduationCap className="w-7 h-7 text-white" />
            </div>
            <div>
                <h1 className="text-xl font-bold font-headline">InsightsLM</h1>
                <p className="text-sm text-muted-foreground">Class 10 SSLC • Tamil Nadu State Board</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
                <Avatar>
                    <AvatarFallback><User/></AvatarFallback>
                </Avatar>
                <span className="font-medium">Demo Student</span>
            </div>
            <Badge variant="secondary" className="bg-green-800/20 text-green-300 border-green-700">2024-25 Syllabus</Badge>
          </div>
        </header>

        <main className="text-center max-w-4xl mx-auto">
            <h2 className="text-5xl font-bold font-headline mb-4">Master Class 10 SSLC with AI</h2>
            <p className="text-lg text-muted-foreground mb-8">
                Interactive AI-powered learning platform for Tamil Nadu State Board Class 10 SSLC. Get personalized study assistance with official textbooks, generate practice quizzes, and ace your board exams.
            </p>
            <div className="flex justify-center gap-3 mb-12">
                <Badge variant="outline" className="text-blue-300 border-blue-700">Official TN Textbooks</Badge>
                <Badge variant="outline" className="text-green-300 border-green-700">SSLC Exam Ready</Badge>
                <Badge variant="outline" className="text-purple-300 border-purple-700">AI-Powered</Badge>
            </div>

            <div className="flex justify-center">
              <Button asChild size="lg" className="text-lg py-6 px-8">
                <Link href="/dashboard">
                  Explore Dashboard
                </Link>
              </Button>
            </div>
        </main>
      </div>
    </div>
  );
}
