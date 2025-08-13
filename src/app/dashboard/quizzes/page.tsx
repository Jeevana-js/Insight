
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Book, CheckCircle, Copy, Play, Target, TrendingUp, RefreshCw, ArrowLeft, ArrowRight, Lightbulb, FileQuestion, Loader2 } from 'lucide-react';
import { subjects } from '@/lib/data';
import { generateQuiz } from '@/ai/flows/generate-quiz';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

type Flashcard = {
  front: string;
  back: string;
};

export default function QuizzesPage() {
  const [selectedSubjectSlug, setSelectedSubjectSlug] = useState('social-science');
  const [flashcards, setFlashcards] = useState<Flashcard[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const { toast } = useToast();

  const handleGenerateQuiz = async () => {
    const subject = subjects.find(s => s.slug === selectedSubjectSlug);
    if (!subject) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Please select a valid subject.",
      });
      return;
    }

    setIsLoading(true);
    setFlashcards(null);
    setCurrentCardIndex(0);
    setIsFlipped(false);

    try {
      const response = await generateQuiz({ textbookContent: subject.textbookContent });
      if (response.flashcards && response.flashcards.length > 0) {
        setFlashcards(response.flashcards);
      } else {
        throw new Error("Failed to generate flashcards.");
      }
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not generate flashcards. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleNextCard = () => {
    if (flashcards && currentCardIndex < flashcards.length - 1) {
      setCurrentCardIndex(prev => prev + 1);
      setIsFlipped(false);
    }
  };

  const handlePrevCard = () => {
    if (currentCardIndex > 0) {
      setCurrentCardIndex(prev => prev - 1);
      setIsFlipped(false);
    }
  };

  const currentSubject = subjects.find(s => s.slug === selectedSubjectSlug);

  return (
    <div className="max-w-7xl mx-auto">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline">Quiz Generator</h1>
        <p className="text-muted-foreground mt-2">
          Test your knowledge with AI-generated questions from your textbook
        </p>
      </header>

      {!flashcards && !isLoading && (
        <>
          <Card className="mb-8">
            <CardHeader className="flex-row items-center gap-4">
                <Target className="w-6 h-6 text-primary"/>
                <CardTitle className="font-headline text-xl">Quiz Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
                <div>
                  <label className="text-sm font-medium text-muted-foreground mb-2 block">Subject</label>
                  <Select value={selectedSubjectSlug} onValueChange={setSelectedSubjectSlug}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select a subject" />
                    </SelectTrigger>
                    <SelectContent>
                      {subjects.map(subject => (
                        <SelectItem key={subject.slug} value={subject.slug}>{subject.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground mb-2 block">Number of Questions</label>
                  <Select defaultValue="10">
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select number of questions" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="5">5 Questions</SelectItem>
                      <SelectItem value="10">10 Questions</SelectItem>
                      <SelectItem value="15">15 Questions</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground mb-2 block">Topic (Optional)</label>
                  <Select defaultValue="all">
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select a topic" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Topics</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
               <div className="mt-6 flex justify-center">
                  <Button size="lg" onClick={handleGenerateQuiz} disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 animate-spin" /> : <Play className="mr-2" />}
                    Start Quiz
                  </Button>
                </div>
            </CardContent>
          </Card>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6 flex items-start gap-4">
                <div className="p-3 rounded-md bg-blue-500/10 text-blue-400">
                    <Copy className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-3xl font-bold">100+</p>
                  <p className="text-muted-foreground text-sm">Available Questions</p>
                   <p className="text-xs text-muted-foreground/80 mt-1">From official textbook</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 flex items-start gap-4">
                 <div className="p-3 rounded-md bg-green-500/10 text-green-400">
                    <CheckCircle className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-3xl font-bold">27</p>
                  <p className="text-muted-foreground text-sm">Topics Covered</p>
                   <p className="text-xs text-muted-foreground/80 mt-1">All syllabus topics</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 flex items-start gap-4">
                 <div className="p-3 rounded-md bg-purple-500/10 text-purple-400">
                    <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-3xl font-bold">SSLC</p>
                  <p className="text-muted-foreground text-sm">Difficulty</p>
                  <p className="text-xs text-muted-foreground/80 mt-1">Board exam level</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      )}

      {isLoading && (
        <Card>
          <CardContent className="text-center min-h-[400px] flex flex-col justify-center items-center">
            <div className="space-y-4 py-8 w-full max-w-md">
              <div className="flex items-center justify-center">
                  <Loader2 className="w-12 h-12 animate-spin text-primary"/>
              </div>
              <p className="text-muted-foreground">Generating your flashcards for {currentSubject?.name}, please wait...</p>
              <Skeleton className="h-48 w-full" />
            </div>
          </CardContent>
        </Card>
      )}

      {flashcards && flashcards.length > 0 && (
        <Card>
           <CardHeader>
             <CardTitle className="font-headline text-2xl">Flashcards for {currentSubject?.name}</CardTitle>
           </CardHeader>
           <CardContent className="text-center min-h-[350px] flex flex-col justify-center items-center">
              <div className="w-full max-w-2xl">
                <div 
                  className="relative w-full h-64 perspective-1000"
                  onClick={() => setIsFlipped(!isFlipped)}
                >
                  <div 
                    className={cn(
                      "absolute w-full h-full transition-transform duration-700 transform-style-3d cursor-pointer",
                      isFlipped ? "rotate-y-180" : ""
                    )}
                  >
                    {/* Front of the card */}
                    <div className="absolute w-full h-full backface-hidden flex items-center justify-center p-6 rounded-lg border bg-card shadow-lg">
                      <p className="text-xl font-semibold">{flashcards[currentCardIndex].front}</p>
                    </div>
                    {/* Back of the card */}
                    <div className="absolute w-full h-full backface-hidden rotate-y-180 flex items-center justify-center p-6 rounded-lg border bg-secondary shadow-lg">
                      <p className="text-lg text-secondary-foreground">{flashcards[currentCardIndex].back}</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-center gap-4 mt-6">
                    <span className="text-sm font-medium text-muted-foreground">
                        Card {currentCardIndex + 1} of {flashcards.length}
                    </span>
                </div>
                 <div className="flex items-center justify-center gap-4 mt-2">
                    <Button onClick={handlePrevCard} disabled={currentCardIndex === 0} size="icon" variant="outline">
                        <ArrowLeft />
                    </Button>
                     <Button onClick={() => setIsFlipped(!isFlipped)} size="icon">
                        <RefreshCw />
                    </Button>
                    <Button onClick={handleNextCard} disabled={currentCardIndex === flashcards.length - 1} size="icon" variant="outline">
                        <ArrowRight />
                    </Button>
                </div>
              </div>
           </CardContent>
           <CardFooter className="justify-center">
             <Button onClick={() => setFlashcards(null)} disabled={isLoading} className="mt-4">
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Book className="mr-2 h-4 w-4" />}
                Back to Quiz Settings
              </Button>
           </CardFooter>
        </Card>
      )}

    </div>
  );
}
