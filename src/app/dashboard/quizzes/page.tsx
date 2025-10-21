
"use client";

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { BookOpen, FileQuestion, AlertCircle } from 'lucide-react';
import { subjects, type Subject } from '@/lib/data';
import { quizData } from '@/lib/quiz-data';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Link from 'next/link';
import { generateLessonId } from '@/lib/utils';
import { Button } from '@/components/ui/button';

type Topic = {
  id: string;
  title: string;
  category: string;
};

type CategorizedTopics = {
  [key: string]: Topic[];
};

export default function QuizzesPage() {
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);

  const socialScience = subjects.find(s => s.slug === 'social-science');

  const categorizedTopics: CategorizedTopics = useMemo(() => {
    if (!socialScience) return {};
    const topics: Topic[] = socialScience.textbookContent
      .split('\n\n')
      .map(p => {
        const lines = p.split('\n');
        const fullTitle = lines[0].trim();
        const [category, ...titleParts] = fullTitle.split(' - ');
        const cleanTitle = titleParts.join(' - ');
        if (!category || !cleanTitle) return null;
        return { 
            id: generateLessonId(socialScience.slug, category, cleanTitle),
            title: cleanTitle, 
            category 
        };
      })
      .filter((t): t is Topic => !!t && !!t.category && !!t.title);

    return topics.reduce((acc: CategorizedTopics, topic) => {
      if (!acc[topic.category]) {
        acc[topic.category] = [];
      }
      acc[topic.category].push(topic);
      return acc;
    }, {});
  }, [socialScience]);

  const handleSelectTopic = (topic: Topic) => {
    setSelectedTopicId(topic.id);
    if (!quizData[topic.id]) {
      // Error state is managed by the alert below
    } else {
        setSelectedTopicId(null); // Clear error if a valid one is clicked next
    }
  };
  
  return (
    <div className="max-w-4xl mx-auto">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold font-headline">Chapter Quizzes</h1>
        <p className="text-muted-foreground mt-2">
          Select a lesson to take a quiz from the {socialScience?.name} textbook.
        </p>
      </header>
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <BookOpen className="w-6 h-6 text-primary"/>
                    <span>Select a Lesson</span>
                </CardTitle>
            </CardHeader>
            <CardContent>
                 {selectedTopicId && !quizData[selectedTopicId] && (
                    <Alert variant="destructive" className="mb-4">
                        <AlertCircle className="h-4 w-4" />
                        <AlertTitle>Quiz Not Available</AlertTitle>
                        <AlertDescription>
                            A quiz for the selected lesson is not yet available. Please check back later.
                        </AlertDescription>
                    </Alert>
                )}
                <Accordion type="single" collapsible className="w-full" defaultValue={Object.keys(categorizedTopics)[0]}>
                    {Object.entries(categorizedTopics).map(([category, topics]) => (
                        <AccordionItem value={category} key={category}>
                            <AccordionTrigger className="text-lg font-semibold">{category}</AccordionTrigger>
                            <AccordionContent>
                                <div className="space-y-2 pl-4">
                                    {topics.map((topic) => (
                                        <Button 
                                            key={topic.id} 
                                            variant="ghost" 
                                            className="w-full justify-start text-left h-auto py-2"
                                            onClick={() => handleSelectTopic(topic)}
                                            asChild
                                        >
                                          <Link href={`/dashboard/quizzes/lesson?lessonId=${topic.id}&subject=${socialScience?.slug}`}>
                                            <FileQuestion className="mr-2 h-4 w-4" />
                                            {topic.title}
                                          </Link>
                                        </Button>
                                    ))}
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </CardContent>
        </Card>
    </div>
  );
}
