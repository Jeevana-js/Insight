import Link from 'next/link';
import { notFound } from 'next/navigation';
import { subjects } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, BookText, Bot, FileQuestion, Upload } from 'lucide-react';
import AITutorClient from './ai-tutor-client';
import QuizGeneratorClient from './quiz-generator-client';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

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

  const topics = subject.textbookContent
    .split('\n\n')
    .map(paragraph => paragraph.trim())
    .filter(paragraph => paragraph)
    .map(paragraph => {
      const lines = paragraph.split('\n');
      return {
        title: lines[0].trim(),
        content: lines.slice(1).join('\n').trim(),
      };
    }).filter(topic => topic.content);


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
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="font-headline text-2xl">Official Textbook</CardTitle>
              <Button variant="outline">
                <Upload className="mr-2 h-4 w-4" />
                Upload PDF
              </Button>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {topics.map((topic, index) => (
                  <AccordionItem value={`item-${index}`} key={index}>
                    <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                      {topic.title}
                    </AccordionTrigger>
                    <AccordionContent className="whitespace-pre-wrap font-body text-base leading-relaxed text-muted-foreground p-2">
                      {topic.content}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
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
