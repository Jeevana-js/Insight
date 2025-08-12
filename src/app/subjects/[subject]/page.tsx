import Link from 'next/link';
import { notFound } from 'next/navigation';
import { subjects } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, BookText, Bot, FileQuestion } from 'lucide-react';
import AITutorClient from './ai-tutor-client';
import QuizGeneratorClient from './quiz-generator-client';
import { Button } from '@/components/ui/button';

type SubjectPageProps = {
  params: {
    subject: string;
  };
};

export default function SubjectPage({ params }: SubjectPageProps) {
  const subject = subjects.find((s) => s.slug === params.subject);

  if (!subject) {
    notFound();
  }

  return (
    <div className="min-h-screen p-4 sm:p-6 md:p-8">
      <header className="mb-6 flex items-center gap-4">
        <Button asChild variant="outline" size="icon">
            <Link href="/dashboard">
              <ArrowLeft className="w-4 h-4" />
            </Link>
        </Button>
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-full bg-primary/20 text-primary">
            <subject.icon className="w-7 h-7" />
          </div>
          <h1 className="font-headline text-3xl sm:text-4xl font-bold text-primary-foreground">
            {subject.name}
          </h1>
        </div>
      </header>
      
      <Tabs defaultValue="textbook" className="w-full">
        <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto mb-6">
          <TabsTrigger value="textbook">
            <BookText className="w-4 h-4 mr-2" />
            Textbook
          </TabsTrigger>
          <TabsTrigger value="tutor">
            <Bot className="w-4 h-4 mr-2" />
            AI Tutor
          </TabsTrigger>
          <TabsTrigger value="quiz">
            <FileQuestion className="w-4 h-4 mr-2" />
            Quiz
          </TabsTrigger>
        </TabsList>

        <TabsContent value="textbook">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Official Textbook</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[60vh] w-full rounded-md border p-4">
                <div className="whitespace-pre-wrap font-body text-base leading-relaxed">
                  {subject.textbookContent}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tutor">
          <AITutorClient textbookContent={subject.textbookContent} />
        </TabsContent>

        <TabsContent value="quiz">
          <QuizGeneratorClient textbookContent={subject.textbookContent} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

export async function generateStaticParams() {
    return subjects.map((subject) => ({
      subject: subject.slug,
    }));
}
