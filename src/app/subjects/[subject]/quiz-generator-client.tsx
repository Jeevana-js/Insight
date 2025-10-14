
"use client";

import { useState } from 'react';
import { generateQuiz, type GenerateQuizOutput } from '@/ai/flows/generate-quiz';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { FileQuestion, Lightbulb, Loader2, RefreshCw, ArrowLeft, ArrowRight, XCircle, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';

type QuizQuestion = GenerateQuizOutput['questions'][0];

export default function QuizGeneratorClient({ textbookContent }: { textbookContent: string }) {
  const [quizData, setQuizData] = useState<GenerateQuizOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const { toast } = useToast();

  const handleGenerateQuiz = async () => {
    setIsLoading(true);
    setQuizData(null);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);

    try {
      const response = await generateQuiz({ textbookContent, questionCount: 5 });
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
    if (selectedAnswer === null) return;
    const currentQuestion = quizData!.questions[currentQuestionIndex];
    if (selectedAnswer === currentQuestion.correctAnswerIndex) {
      setScore(prev => prev + 1);
    }
    setIsAnswered(true);
  };

  const handleNextQuestion = () => {
    setIsAnswered(false);
    setSelectedAnswer(null);
    if (quizData && currentQuestionIndex < quizData.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };
  
  if (isLoading) {
    return (
       <Card className="w-full max-w-3xl mx-auto">
          <CardHeader>
            <CardTitle>Generating Quiz...</CardTitle>
          </CardHeader>
          <CardContent className="text-center min-h-[400px] flex flex-col justify-center items-center">
            <Loader2 className="w-12 h-12 animate-spin text-primary mb-4"/>
            <p className="text-muted-foreground">Generating your quiz, please wait...</p>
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
            <CardFooter className="flex-col sm:flex-row justify-center gap-4">
                <Button onClick={handleGenerateQuiz}>
                    <RefreshCw className="mr-2" />
                    Take Again
                </Button>
            </CardFooter>
        </Card>
      )
    }
    
    const currentQuestion = quizData.questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / quizData.questions.length) * 100;

    return (
       <Card className="w-full max-w-3xl mx-auto">
         <CardHeader>
           <CardTitle className="font-headline text-2xl">Quiz</CardTitle>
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
                {currentQuestionIndex === quizData.questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
                <ArrowRight className="ml-2" />
            </Button>
          )}
         </CardFooter>
      </Card>
    )
  }

  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Quiz Generator</CardTitle>
      </CardHeader>
      <CardContent className="text-center min-h-[350px] flex flex-col justify-center items-center">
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
      </CardContent>
    </Card>
  );
}
