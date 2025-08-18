
'use client';

import { subjects } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useState, useMemo } from 'react';
import { FileText, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';


type Topic = {
  id: string;
  title: string;
  content: string;
};

type CategorizedTopics = {
  [key: string]: Topic[];
};

const SimpleChapterContent = ({ topic }: { topic: Topic }) => {
    return (
        <AccordionItem value={topic.id}>
            <AccordionTrigger 
                className="text-lg font-semibold hover:no-underline text-left"
            >
                {topic.title}
            </AccordionTrigger>
            <AccordionContent className="whitespace-pre-wrap font-body text-base leading-relaxed text-muted-foreground p-4 bg-secondary/20 rounded-md">
                {topic.content}
            </AccordionContent>
        </AccordionItem>
    );
}


export default function TextbooksPage() {
  const subject = subjects.find((s) => s.slug === 'social-science');
  const [searchTerm, setSearchTerm] = useState('');

  if (!subject) {
    notFound();
  }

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

  const categorizedTopics: CategorizedTopics = 
    topics.reduce((acc: CategorizedTopics, topic) => {
      const [category, ...titleParts] = topic.title.split(' - ');
      const cleanTitle = titleParts.join(' - ');
      const topicId = `${subject.slug}-${category.toLowerCase().replace(/\s+/g, '-')}-${cleanTitle.toLowerCase().replace(/\s+/g, '-')}`;
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push({ ...topic, title: cleanTitle, id: topicId });
      return acc;
    }, {});

  const filteredCategorizedTopics = useMemo(() => {
    if (!searchTerm) {
      return categorizedTopics;
    }

    const lowercasedFilter = searchTerm.toLowerCase();
    const filtered: CategorizedTopics = {};

    for (const category in categorizedTopics) {
      const filteredTopics = categorizedTopics[category].filter(topic =>
        topic.title.toLowerCase().includes(lowercasedFilter) ||
        topic.content.toLowerCase().includes(lowercasedFilter)
      );
      if (filteredTopics.length > 0) {
        filtered[category] = filteredTopics;
      }
    }
    return filtered;
  }, [searchTerm, categorizedTopics]);

  const [activeAccordionItem, setActiveAccordionItem] = useState<string | undefined>();
  
  return (
    <div className="flex flex-col h-full">
        <header className="mb-8">
            <h1 className="text-3xl font-bold font-headline">Textbooks</h1>
            <p className="text-muted-foreground">Read the official Samacheer Kalvi textbooks</p>
        </header>
      <Card className="flex-grow flex flex-col">
        <CardHeader className="flex-row items-center justify-between">
          <div className="flex items-center gap-4">
            <FileText className="w-8 h-8 text-primary" />
            <div>
              <CardTitle className="font-headline text-xl">{subject.name} Textbook</CardTitle>
              <CardDescription>Official textbook from Tamil Nadu State Board (2024-25 Edition)</CardDescription>
            </div>
          </div>
           <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search topics..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent className="flex-grow p-6">
            <div className="space-y-6">
                {Object.keys(filteredCategorizedTopics).length === 0 ? (
                    <div className="text-center text-muted-foreground py-16">
                        <Search className="w-12 h-12 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold">No Results Found</h3>
                        <p>Try adjusting your search term to find what you're looking for.</p>
                    </div>
                ) : Object.entries(filteredCategorizedTopics).map(([category, categoryTopics]) => (
                    <div key={category}>
                        <h2 className="text-2xl font-bold font-headline mb-4 pb-2 border-b">{category}</h2>
                        <Accordion 
                            type="single" 
                            collapsible 
                            className="w-full"
                            value={activeAccordionItem}
                            onValueChange={(value) => setActiveAccordionItem(value || undefined)}
                        >
                            {categoryTopics.map((topic, index) => (
                                <SimpleChapterContent 
                                    topic={topic} 
                                    key={index} 
                                />
                            ))}
                        </Accordion>
                    </div>
                ))}
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
