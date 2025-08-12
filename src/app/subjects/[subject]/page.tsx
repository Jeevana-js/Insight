

'use client';

import Link from 'next/link';
import { notFound, useSearchParams } from 'next/navigation';
import { subjects } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, BookText, Bot, CheckCircle } from 'lucide-react';
import AITutorClient from './ai-tutor-client';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useProgress } from '@/hooks/use-progress';

type SubjectPageProps = {
  params: {
    subject: string;
  };
};

type Topic = {
  id: string;
  title: string;
  content: string;
};

type CategorizedTopics = {
  [key: string]: Topic[];
};

export default function SubjectPage({ params }: SubjectPageProps) {
  const searchParams = useSearchParams();
  const subject = subjects.find((s) => s.slug === params.subject);
  const { completedLessons, toggleLesson, isLoaded } = useProgress();

  if (!subject) {
    notFound();
  }

  const isCategorized = subject.slug === 'social-science' || subject.slug === 'science' || subject.slug === 'english';

  const topics: Topic[] = subject.textbookContent
    .split('\n\n')
    .map(paragraph => paragraph.trim())
    .filter(paragraph => paragraph)
    .map(paragraph => {
      const lines = paragraph.split('\n');
      const title = lines[0].trim();
      return {
        id: `${subject.slug}-${title.toLowerCase().replace(/\s+/g, '-')}`,
        title: title,
        content: lines.slice(1).join('\n').trim(),
      };
    }).filter(topic => topic.content);

  const categorizedTopics: CategorizedTopics | null = isCategorized ?
    topics.reduce((acc: CategorizedTopics, topic) => {
      const [category, ...titleParts] = topic.title.split(' - ');
      const cleanTitle = titleParts.join(' - ');
      const topicId = `${subject.slug}-${category.toLowerCase().replace(/\s+/g, '-')}-${cleanTitle.toLowerCase().replace(/\s+/g, '-')}`;
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push({ ...topic, title: cleanTitle, id: topicId });
      return acc;
    }, {})
    : null;

  const tab = searchParams.get('tab');

  const getCategorySlug = (category: string) => {
    return category.toLowerCase().replace(/\s+/g, '-');
  }

  const defaultTabValue = categorizedTopics 
    ? tab && Object.keys(categorizedTopics).map(getCategorySlug).includes(tab)
      ? Object.keys(categorizedTopics).find(c => getCategorySlug(c) === tab) ?? Object.keys(categorizedTopics)[0]
      : Object.keys(categorizedTopics)[0]
    : undefined;

  const getGridColsClass = (count: number) => {
    switch (count) {
      case 1: return 'grid-cols-1';
      case 2: return 'grid-cols-2';
      case 3: return 'grid-cols-3';
      case 4: return 'grid-cols-4';
      case 5: return 'grid-cols-5';
      case 6: return 'grid-cols-6';
      default: return 'grid-cols-1';
    }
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
        <TabsList className="grid w-full grid-cols-2 max-w-sm mx-auto mb-6">
          <TabsTrigger value="textbook">
            <BookText className="w-4 h-4 mr-2" />
            Textbook
          </TabsTrigger>
          <TabsTrigger value="tutor">
            <Bot className="w-4 h-4 mr-2" />
            AI Tutor
          </TabsTrigger>
        </TabsList>

        <TabsContent value="textbook">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Official Textbook</CardTitle>
            </CardHeader>
            <CardContent>
              {isCategorized && categorizedTopics ? (
                 <Tabs defaultValue={defaultTabValue} className="w-full">
                    {!tab && (
                      <TabsList className={`grid w-full ${getGridColsClass(Object.keys(categorizedTopics).length)} max-w-2xl mx-auto mb-4`}>
                          {Object.keys(categorizedTopics).map(category => (
                              <TabsTrigger key={category} value={category}>
                                  {category}
                              </TabsTrigger>
                          ))}
                      </TabsList>
                    )}
                    {Object.entries(categorizedTopics).map(([category, categoryTopics]) => (
                        <TabsContent key={category} value={category}>
                             <Accordion type="single" collapsible className="w-full">
                                {categoryTopics.map((topic, index) => {
                                  const isCompleted = completedLessons[topic.id];
                                  return (
                                    <AccordionItem value={`item-${category}-${index}`} key={index}>
                                        <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                                        <span className="flex items-center gap-2">
                                          {isCompleted && <CheckCircle className="w-5 h-5 text-primary" />}
                                          {topic.title}
                                        </span>
                                        </AccordionTrigger>
                                        <AccordionContent className="whitespace-pre-wrap font-body text-base leading-relaxed text-muted-foreground p-2">
                                          {topic.content}
                                          <Button onClick={() => toggleLesson(topic.id)} className="mt-4">
                                            {isCompleted ? 'Mark as Incomplete' : 'Mark as Complete'}
                                          </Button>
                                        </AccordionContent>
                                    </AccordionItem>
                                  )
                                })}
                            </Accordion>
                        </TabsContent>
                    ))}
                 </Tabs>
              ) : (
                <Accordion type="single" collapsible className="w-full">
                    {topics.map((topic, index) => {
                      const isCompleted = completedLessons[topic.id];
                      return (
                        <AccordionItem value={`item-${index}`} key={index}>
                            <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                              <span className="flex items-center gap-2">
                                {isCompleted && <CheckCircle className="w-5 h-5 text-primary" />}
                                {topic.title}
                              </span>
                            </AccordionTrigger>
                            <AccordionContent className="whitespace-pre-wrap font-body text-base leading-relaxed text-muted-foreground p-2">
                              {topic.content}
                              <Button onClick={() => toggleLesson(topic.id)} className="mt-4">
                                {isCompleted ? 'Mark as Incomplete' : 'Mark as Complete'}
                              </Button>
                            </AccordionContent>
                        </AccordionItem>
                      )
                    })}
                </Accordion>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tutor">
          <AITutorClient textbookContent={subject.textbookContent} />
        </TabsContent>

      </Tabs>
    </div>
  );
}

// Keeping this commented out as generateStaticParams can't be used with useSearchParams
// export async function generateStaticParams() {
//     return subjects.map((subject) => ({
//       subject: subject.slug,
//     }));
// }
