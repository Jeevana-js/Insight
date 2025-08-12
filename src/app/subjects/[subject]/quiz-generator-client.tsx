"use client";

import { useState } from 'react';
import { generateQuiz } from '@/ai/flows/generate-quiz';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { FileQuestion, Lightbulb, Loader2 } from 'lucide-react';

type QAPair = {
  question: string;
  answer: string;
};

export default function QuizGeneratorClient({ textbookContent }: { textbookContent: string }) {
  const [quiz, setQuiz] = useState<QAPair[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerateQuiz = async () => {
    setIsLoading(true);
    setQuiz(null);

    try {
      const response = await generateQuiz({ textbookContent });
      if (response.quiz) {
        const parsedQuiz = response.quiz
          .split(/(?=Question:)/g)
          .map(qa => qa.replace('Question:', '').trim())
          .filter(Boolean)
          .map(qaBlock => {
            const [question, ...answerParts] = qaBlock.split('Answer:');
            return {
              question: question.trim(),
              answer: answerParts.join('Answer:').trim() || 'No answer provided.',
            };
          });
        setQuiz(parsedQuiz);
      } else {
        throw new Error("Failed to generate quiz.");
      }
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not generate a quiz. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Quiz Generator</CardTitle>
      </CardHeader>
      <CardContent className="text-center">
        {!quiz && !isLoading && (
          <div className="flex flex-col items-center gap-4 py-8">
             <div className="p-4 rounded-full bg-primary/20 text-primary">
                <FileQuestion className="w-12 h-12" />
             </div>
            <p className="text-muted-foreground">Click the button to generate a quiz from the textbook.</p>
            <Button onClick={handleGenerateQuiz} disabled={isLoading} size="lg">
              <Lightbulb className="mr-2 h-5 w-5" />
              Generate Quiz
            </Button>
          </div>
        )}

        {isLoading && (
          <div className="space-y-4 py-8">
             <div className="flex items-center justify-center">
                <Loader2 className="w-12 h-12 animate-spin text-primary"/>
             </div>
            <p className="text-muted-foreground">Generating your quiz, please wait...</p>
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        )}

        {quiz && (
          <div className="text-left">
            <Accordion type="single" collapsible className="w-full">
              {quiz.map((item, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger className="font-semibold text-lg hover:no-underline">
                     <span className="text-primary mr-2">Q:</span> {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground bg-secondary/50 p-4 rounded-md">
                    <p className="font-semibold text-foreground mb-2">Answer:</p>
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <Button onClick={handleGenerateQuiz} disabled={isLoading} className="mt-8 mx-auto flex">
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Lightbulb className="mr-2 h-4 w-4" />}
              Generate Another Quiz
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
