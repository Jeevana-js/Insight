
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { GraduationCap, Book, Sparkles } from 'lucide-react';

export default function SelectClassPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full bg-background text-foreground p-4">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold font-headline">Welcome to Class 10</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Master your Samacheer Kalvi Class 10 curriculum with AI-powered learning
        </p>
      </header>

      <main>
        <Link href="/dashboard" className="block transform transition-transform hover:scale-105">
          <Card className="w-full max-w-md overflow-hidden hover:shadow-2xl hover:border-primary/50">
            <CardContent className="p-8 text-center flex flex-col items-center">
              <div className="p-4 bg-primary/20 rounded-xl mb-4">
                <GraduationCap className="w-10 h-10 text-primary" />
              </div>
              <h2 className="text-2xl font-bold font-headline">Class 10</h2>
              <p className="text-muted-foreground">SSLC - Secondary School Leaving Certificate</p>
              
              <div className="my-6 w-full border-t border-border"></div>

              <div className="flex items-center gap-2 text-muted-foreground">
                <Book className="w-5 h-5" />
                <span>5 Core Subjects</span>
              </div>
              <p className="text-sm mt-2">Tamil • English • Mathematics • Science • Social Science</p>

              <div className="mt-6 w-full bg-primary/10 border border-primary/20 rounded-lg p-4 text-center">
                 <div className="flex items-center justify-center gap-2 font-semibold text-primary">
                    <Sparkles className="w-5 h-5" />
                    <span>New 2024-25 Syllabus</span>
                 </div>
                 <p className="text-sm text-primary/80 mt-1">Official TN Textbooks</p>
              </div>
            </CardContent>
          </Card>
        </Link>
      </main>
    </div>
  );
}
