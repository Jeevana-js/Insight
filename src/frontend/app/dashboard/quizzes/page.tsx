
"use client";

import { useState } from 'react';
import { Button } from '@/frontend/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/frontend/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/frontend/components/ui/select';
import { Book, CheckCircle, Copy, Play, Target, TrendingUp, RefreshCw, ArrowLeft, ArrowRight, Lightbulb, FileQuestion, Loader2, XCircle } from 'lucide-react';
import { subjects } from '@/frontend/lib/data';
import { generateQuiz, type GenerateQuizOutput } from '@/backend/ai/flows/generate-quiz';
import { useToast } from '@/frontend/hooks/use-toast';
import { Skeleton } from '@/frontend/components/ui/skeleton';
import { cn } from '@/frontend/lib/utils';
import { RadioGroup, RadioGroupItem } from '@/frontend/components/ui/radio-group';
import { Label } from '@/frontend/components/ui/label';
import { Progress } from '@/frontend/components/ui/progress';

type QuizQuestion = GenerateQuizOutput['questions'][0];

export default function QuizzesPage() {
  const [selectedSubjectSlug, setSelectedSubjectSlug] = useState('social-science');
  const [questionCount, setQuestionCount] = useState(5);
  const [quizData, setQuizData] = useState<GenerateQuizOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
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
    setQuizData(null);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);

    try {
      const response = await generateQuiz({ textbookContent: subject.textbookContent, questionCount });
      if (response.questions && response.questions.length > 0) {
        setQuizData(response);
      } else {
        throw new Error("Failed to generate quiz questions.");
      }
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not generate quiz. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnswerSubmit = () => {
    if (selectedAnswer === null) {
      toast({
        variant: "destructive",
        title: "No answer selected",
        description: "Please select an answer before submitting.",
      });
      return;
    }
    const currentQuestion = quizData!.questions[currentQuestionIndex];
    if (selectedAnswer === currentQuestion.correctAnswerIndex) {
      setScore(prev => prev + 1);
    }
    setIsAnswered(true);
  };

  const handleNextQuestion = () => {
    setIsAnswered(false);
    setSelectedAnswer(null);
    setCurrentQuestionIndex(prev => prev + 1);
  };
  
  const restartQuiz = () => {
    setQuizData(null);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);
  };
  
  const currentSubject = subjects.find(s => s.slug === selectedSubjectSlug);
  
  if (isLoading) {
    return (
       <Card className="max-w-4xl mx-auto">
          <CardContent className="text-center min-h-[400px] flex flex-col justify-center items-center">
            <div className="space-y-4 py-8 w-full max-w-md">
              <div className="flex items-center justify-center">
                  <Loader2 className="w-12 h-12 animate-spin text-primary"/>
              </div>
              <p className="text-muted-foreground">Generating your quiz for {currentSubject?.name}, please wait...</p>
              <div className="space-y-2">
                <Skeleton className="h-8 w-full" />
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-8 w-1/2 mx-auto" />
              </div>
            </div>
          </CardContent>
        </Card>
    )
  }

  if (quizData) {
    const isQuizFinished = currentQuestionIndex >= quizData.questions.length;
    
    if (isQuizFinished) {
      return (
        <Card className="max-w-2xl mx-auto text-center">
            <CardHeader>
                <CardTitle className="font-headline text-3xl">Quiz Complete!</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-lg">Your score:</p>
                <p className="text-5xl font-bold my-4">{score} / {quizData.questions.length}</p>
                <Progress value={(score / quizData.questions.length) * 100} className="w-full" />
            </CardContent>
            <CardFooter className="flex justify-center gap-4">
                <Button onClick={restartQuiz}>
                    <RefreshCw className="mr-2" />
                    Take Another Quiz
                </Button>
            </CardFooter>
        </Card>
      )
    }

    const currentQuestion = quizData.questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex) / quizData.questions.length) * 100;

    return (
       <Card className="max-w-4xl mx-auto">
         <CardHeader>
           <CardTitle className="font-headline text-2xl">{currentSubject?.name} Quiz</CardTitle>
           <div className="flex items-center gap-4 mt-2">
                <Progress value={progress} className="w-full" />
                <span>{currentQuestionIndex + 1} / {quizData.questions.length}</span>
           </div>
         </CardHeader>
         <CardContent className="min-h-[350px]">
            <p className="text-lg font-semibold mb-4">{currentQuestion.question}</p>
            <RadioGroup 
              value={selectedAnswer !== null ? String(selectedAnswer) : undefined} 
              onValueChange={(val) => setSelectedAnswer(Number(val))}
              disabled={isAnswered}
              className="space-y-3"
            >
              {currentQuestion.options.map((option, index) => {
                const isCorrect = index === currentQuestion.correctAnswerIndex;
                const isSelected = index === selectedAnswer;
                return (
                  <Label 
                    key={index} 
                    className={cn(
                      "flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition-colors",
                      isAnswered && isCorrect && "bg-green-500/10 border-green-500 text-green-700",
                      isAnswered && isSelected && !isCorrect && "bg-red-500/10 border-red-500 text-red-700",
                      !isAnswered && "hover:bg-secondary/50"
                    )}
                  >
                    <RadioGroupItem value={String(index)} id={`option-${index}`} />
                    <span>{option}</span>
                    {isAnswered && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-red-500 ml-auto"/>}
                    {isAnswered && isCorrect && <CheckCircle className="w-5 h-5 text-green-500 ml-auto"/>}
                  </Label>
                )
              })}
            </RadioGroup>
            {isAnswered && (
                <div className="mt-4 p-4 rounded-md bg-secondary">
                    <h4 className="font-bold">Explanation:</h4>
                    <p className="text-muted-foreground">{currentQuestion.explanation}</p>
                </div>
            )}
         </CardContent>
         <CardFooter className="justify-end">
          {!isAnswered ? (
             <Button onClick={handleAnswerSubmit} disabled={selectedAnswer === null}>Submit Answer</Button>
          ) : (
            <Button onClick={handleNextQuestion}>
                Next Question <ArrowRight className="ml-2" />
            </Button>
          )}
         </CardFooter>
      </Card>
    )
  }
  
  return (
    <div className="max-w-7xl mx-auto">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline">Quiz Generator</h1>
        <p className="text-muted-foreground mt-2">
          Test your knowledge with AI-generated questions from your textbook
        </p>
      </header>
        <>
          <Card className="mb-8 max-w-2xl mx-auto">
            <CardHeader className="flex-row items-center gap-4">
                <Target className="w-6 h-6 text-primary"/>
                <CardTitle className="font-headline text-xl">Quiz Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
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
                  <Select value={String(questionCount)} onValueChange={(val) => setQuestionCount(Number(val))}>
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
              </div>
               <div className="mt-6 flex justify-center">
                  <Button size="lg" onClick={handleGenerateQuiz} disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 animate-spin" /> : <Play className="mr-2" />}
                    Start Quiz
                  </Button>
                </div>
            </CardContent>
          </Card>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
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
    </div>
  );
}
