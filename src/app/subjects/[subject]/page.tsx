

'use client';

import Link from 'next/link';
import { notFound, useSearchParams, useParams } from 'next/navigation';
import { subjects } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, BookText, Bot, CheckCircle, Sparkles, Loader2, Lightbulb, Star } from 'lucide-react';
import AITutorClient from './ai-tutor-client';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useProgress } from '@/hooks/use-progress';
import { useState, useEffect } from 'react';
import { summarizeChapter, type SummarizeChapterOutput } from '@/ai/flows/summarize-chapter';
import { useToast } from '@/hooks/use-toast';

type SubjectPageProps = {
  // params are now read from the hook
};

type Topic = {
  id: string;
  title: string;
  content: string;
};

type CategorizedTopics = {
  [key: string]: Topic[];
};

type ChapterSummary = {
  isLoading: boolean;
  data: SummarizeChapterOutput | null;
  error: string | null;
  showMore: boolean;
};

const ChapterContent = ({ topic, isOpen, onToggle }: { topic: Topic, isOpen: boolean, onToggle: () => void }) => {
  const { completedLessons, toggleLesson } = useProgress();
  const [summary, setSummary] = useState<ChapterSummary>({
    isLoading: false,
    data: null,
    error: null,
    showMore: false,
  });
  const { toast } = useToast();

  const isCompleted = completedLessons[topic.id];

  const fetchSummary = async () => {
    if (summary.data || summary.isLoading) return; // Don't fetch if already have data or loading

    setSummary({ isLoading: true, data: null, error: null, showMore: false });
    try {
      const result = await summarizeChapter({ chapterContent: topic.content });
      setSummary({ isLoading: false, data: result, error: null, showMore: false });
    } catch (err) {
      console.error(err);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to generate chapter summary.',
      });
      setSummary({ isLoading: false, data: null, error: 'Failed to load summary.', showMore: false });
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchSummary();
    }
  }, [isOpen]);


  return (
     <AccordionItem value={topic.id}>
      <AccordionTrigger 
        className="text-lg font-semibold hover:no-underline text-left"
        onClick={onToggle}
      >
        <span className="flex items-center gap-2">
          {isCompleted && <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />}
          {topic.title}
        </span>
      </AccordionTrigger>
      <AccordionContent className="whitespace-pre-wrap font-body text-base leading-relaxed text-muted-foreground p-4 bg-secondary/20 rounded-md">
        <div className="flex flex-col items-start gap-4">
          <p className="text-muted-foreground">{topic.content}</p>
          {summary.isLoading && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Generating summary...</span>
            </div>
          )}
          {summary.error && <p className="text-destructive">{summary.error}</p>}
          {summary.data && (
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2"><Sparkles className="text-primary"/> Summary</h4>
                <ul className="list-disc pl-5 space-y-1">
                  {summary.data.summary.map((point, i) => <li key={i}>{point}</li>)}
                </ul>
              </div>
              
              {summary.showMore && (
                <>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2"><Lightbulb className="text-yellow-400" /> Highlights</h4>
                    <ul className="list-disc pl-5 space-y-1">
                      {summary.data.highlights.map((highlight, i) => <li key={i}>{highlight}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2"><Star className="text-amber-400" /> Important Points</h4>
                    <ul className="list-disc pl-5 space-y-1">
                      {summary.data.importantPoints.map((point, i) => <li key={i}>{point}</li>)}
                    </ul>
                  </div>
                </>
              )}
            </div>
          )}
          
          <div className="flex gap-2 items-center mt-4 flex-wrap">
              {summary.data && (
                <Button onClick={() => setSummary(s => ({...s, showMore: !s.showMore}))}>
                    {summary.showMore ? 'Show Less' : 'Show More Details'}
                  </Button>
              )}
              <Button onClick={() => toggleLesson(topic.id)} variant="outline">
                {isCompleted ? 'Mark as Incomplete' : 'Mark as Complete'}
              </Button>
          </div>

        </div>
      </AccordionContent>
    </AccordionItem>
  )
}


export default function SubjectPage() {
  const searchParams = useSearchParams();
  const params = useParams();
  const subject = subjects.find((s) => s.slug === params.subject);
  const { isLoaded } = useProgress();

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
  
  const [activeAccordionItem, setActiveAccordionItem] = useState<string | undefined>();


  const getGridColsClass = (count: number) => {
    switch (count) {
      case 1: return 'grid-cols-1';
      case 2: return 'grid-cols-2';
      case 3: return 'grid-cols-3';
      case 4: return 'grid-cols-4';
      case 5: return 'grid-cols-5';
      case 6: return 'grid-cols-6';
      default: return 'grid-cols-1 md:grid-cols-4';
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
          <h1 className="font-headline text-3xl sm:text-4xl font-bold">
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
                      <TabsList className={`grid w-full ${getGridColsClass(Object.keys(categorizedTopics).length)} max-w-full lg:max-w-3xl mx-auto mb-4`}>
                          {Object.keys(categorizedTopics).map(category => (
                              <TabsTrigger key={category} value={category}>
                                  {category}
                              </TabsTrigger>
                          ))}
                      </TabsList>
                    )}
                    {Object.entries(categorizedTopics).map(([category, categoryTopics]) => (
                        <TabsContent key={category} value={category}>
                            <h3 className="text-xl font-bold font-headline mb-4">{category}</h3>
                             <Accordion 
                                type="single" 
                                collapsible 
                                className="w-full"
                                value={activeAccordionItem}
                                onValueChange={(value) => setActiveAccordionItem(value || undefined)}
                             >
                                {categoryTopics.map((topic, index) => (
                                    <ChapterContent 
                                      topic={topic} 
                                      key={index} 
                                      isOpen={activeAccordionItem === topic.id} 
                                      onToggle={() => setActiveAccordionItem(activeAccordionItem === topic.id ? undefined : topic.id)}
                                    />
                                ))}
                            </Accordion>
                        </TabsContent>
                    ))}
                 </Tabs>
              ) : (
                <Accordion 
                    type="single" 
                    collapsible 
                    className="w-full"
                    value={activeAccordionItem}
                    onValueChange={(value) => setActiveAccordionItem(value || undefined)}
                >
                    {topics.map((topic, index) => (
                         <ChapterContent 
                            topic={topic} 
                            key={index} 
                            isOpen={activeAccordionItem === topic.id} 
                            onToggle={() => setActiveAccordionItem(activeAccordionItem === topic.id ? undefined : topic.id)}
                         />
                    ))}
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
