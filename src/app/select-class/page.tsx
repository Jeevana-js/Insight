import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BrainCircuit, Zap, BookOpen, GraduationCap, Book, Star } from 'lucide-react';

const features = [
  {
    icon: BrainCircuit,
    title: 'AI Study Assistant',
    description: 'Interactive AI tutor trained on official Samacheer Kalvi textbooks for all 5 SSLC subjects',
    href: '#',
  },
  {
    icon: Zap,
    title: 'SSLC Practice Quizzes',
    description: 'AI-generated practice questions based on your Class 10 syllabus and past exam patterns',
    href: '#',
  },
  {
    icon: BookOpen,
    title: 'Official Textbooks',
    description: 'Access official TN Board textbooks (2024-25) with interactive PDF viewer and search',
    href: '#',
  },
];

export default function SelectClassPage() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground p-4 sm:p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {features.map((feature, index) => (
            <Card key={index} className="bg-card border-border/50 hover:border-primary/50 transition-all duration-300">
              <CardHeader className="flex flex-row items-start gap-4">
                <feature.icon className="w-8 h-8 text-primary mt-1" />
                <div>
                  <CardTitle className="text-lg font-bold">{feature.title}</CardTitle>
                  <CardDescription className="text-muted-foreground mt-1 text-sm">
                    {feature.description}
                  </CardDescription>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>

        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold font-headline">
            Welcome to Class 10
          </h1>
          <p className="mt-2 text-muted-foreground">
            Access your Samacheer Kalvi Class 10 curriculum with AI-powered learning
          </p>
        </header>

        <div className="flex justify-center">
          <Link href="/dashboard" className="w-full max-w-md group">
            <Card className="w-full bg-card border-border/50 p-6 group-hover:border-primary transition-colors duration-300">
              <CardHeader className="text-center p-0">
                <div className="flex justify-center mb-4">
                  <div className="p-4 rounded-full bg-primary/10">
                    <GraduationCap className="w-12 h-12 text-primary" />
                  </div>
                </div>
                <CardTitle className="text-3xl font-headline">Class 10</CardTitle>
                <CardDescription>SSLC - Secondary School Leaving Certificate</CardDescription>
              </CardHeader>
              <CardContent className="text-center p-0 mt-6">
                <div className="flex items-center justify-center gap-2 text-muted-foreground">
                    <Book className="w-5 h-5"/>
                    <p className="font-semibold">5 Core Subjects</p>
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                    Tamil • English • Mathematics • Science • Social Science
                </p>
                <div className="w-full mt-6 rounded-md bg-blue-900/50 text-white group-hover:bg-blue-900/70 border border-blue-700 px-8 py-2 flex items-center justify-center">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <div>
                      <p className="font-bold text-sm">New 2024-25 Syllabus</p>
                      <p className="font-normal text-xs text-muted-foreground">Official TN Textbooks</p>
                    </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
}
