
"use client";

import { useState, useRef } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { aiTutor, type AiTutorOutput } from '@/backend/ai/flows/ai-tutor';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/frontend/components/ui/card';
import { Textarea } from '@/frontend/components/ui/textarea';
import { Button } from '@/frontend/components/ui/button';
import { Pencil, Upload, Bot, User, Loader2, Sparkles, MessageSquareQuote, Bookmark } from 'lucide-react';
import { subjects } from '@/frontend/lib/data';
import { useToast } from '@/frontend/hooks/use-toast';
import { Avatar, AvatarFallback } from '@/frontend/components/ui/avatar';
import { cn } from '@/frontend/lib/utils';
import { ScrollArea } from '@/frontend/components/ui/scroll-area';
import Image from 'next/image';

const formSchema = z.object({
  question: z.string().min(10, 'Please enter a question with at least 10 characters.'),
});
type FormValues = z.infer<typeof formSchema>;

export default function HomeworkPage() {
  const [answer, setAnswer] = useState<AiTutorOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [question, setQuestion] = useState('');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  const socialScienceSubject = subjects.find(s => s.slug === 'social-science');

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    if (!socialScienceSubject) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Social Science textbook content not found.',
      });
      return;
    }

    setIsLoading(true);
    setQuestion(data.question);
    setAnswer(null);

    try {
      const response = await aiTutor({
        textbookContent: socialScienceSubject.textbookContent,
        question: data.question,
        subjectName: 'Social Science',
        photoDataUri: uploadedImage || undefined,
      });
      setAnswer(response);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not get an answer. Please try again later.',
      });
    } finally {
      setIsLoading(false);
      reset();
      setUploadedImage(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSubmit(onSubmit)();
    }
  };

  return (
    <div>
      <header className="mb-8">
        <h1 className="text-3xl font-bold font-headline">Homework Helper</h1>
        <p className="text-muted-foreground">Get AI assistance for Class 10 Social Science homework</p>
      </header>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Pencil className="w-6 h-6" />
              <span>Ask Your Question</span>
            </CardTitle>
          </CardHeader>
          <form onSubmit={handleSubmit(onSubmit)}>
            <CardContent>
              <Textarea
                {...register('question')}
                onKeyDown={handleKeyDown}
                placeholder="Type your homework question here... (e.g., 'Explain the causes of World War I', 'What are the functions of the Prime Minister?')"
                className="min-h-[150px] text-base"
                disabled={isLoading}
              />
              {errors.question && <p className="text-sm text-destructive mt-2">{errors.question.message}</p>}
               {uploadedImage && (
                <div className="mt-4">
                  <p className="text-sm font-medium mb-2">Image Preview:</p>
                  <Image src={uploadedImage} alt="Uploaded preview" width={100} height={100} className="rounded-md border" />
                </div>
              )}
              <div className="mt-4 flex flex-col sm:flex-row gap-2">
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? <Loader2 className="mr-2 animate-spin" /> : <Sparkles className="mr-2" />}
                  Get AI Help
                </Button>
                <Button variant="outline" onClick={() => fileInputRef.current?.click()} type="button" disabled={isLoading}>
                  <Upload className="mr-2" />
                  Upload Image
                </Button>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageUpload}
                  className="hidden"
                  accept="image/*"
                />
              </div>
            </CardContent>
          </form>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Bot className="w-6 h-6" />
                    <span>AI Generated Answer</span>
                </CardTitle>
            </CardHeader>
            <CardContent>
                <ScrollArea className="h-[40vh] w-full rounded-md border p-4">
                     {isLoading && (
                        <div className="flex items-center gap-4">
                            <Avatar>
                                <AvatarFallback><Bot /></AvatarFallback>
                            </Avatar>
                            <div className="rounded-lg p-3 bg-secondary text-secondary-foreground">
                                <Loader2 className="w-5 h-5 animate-spin" />
                            </div>
                        </div>
                    )}

                    {!isLoading && answer && (
                       <div>
                            <div className="flex justify-end items-start gap-4 mb-4">
                                <div className="max-w-xl rounded-lg p-3 bg-primary text-primary-foreground">
                                    <p className="whitespace-pre-wrap">{question}</p>
                                </div>
                                <Avatar>
                                    <AvatarFallback><User /></AvatarFallback>
                                </Avatar>
                            </div>
                            <div className="flex items-start gap-4">
                                <Avatar>
                                    <AvatarFallback><Bot /></AvatarFallback>
                                </Avatar>
                                <div className="max-w-xl rounded-lg p-3 bg-secondary text-secondary-foreground">
                                    <p className="whitespace-pre-wrap">{answer.answer}</p>
                                    {answer.chapter && (
                                     <div className="mt-4 p-3 rounded-md bg-background/50">
                                        <h4 className="font-semibold mb-2 flex items-center gap-2 text-sm">
                                            <Bookmark className="w-4 h-4" />
                                            Source Chapter
                                        </h4>
                                        <p className="text-sm text-muted-foreground">{answer.chapter}</p>
                                     </div>
                                   )}
                                    {answer.citations && answer.citations.length > 0 && (
                                      <div className="mt-4">
                                        <h4 className="font-semibold mb-2 flex items-center gap-2">
                                          <MessageSquareQuote className="w-4 h-4" />
                                          Source Citations
                                        </h4>
                                        <div className="space-y-2">
                                          {answer.citations.map((citation, i) => (
                                            <blockquote key={i} className="border-l-4 border-muted-foreground/50 pl-4 text-sm text-muted-foreground italic">
                                              {citation}
                                            </blockquote>
                                          ))}
                                        </div>
                                      </div>
                                    )}
                                </div>
                            </div>
                       </div>
                    )}
                    
                    {!isLoading && !answer && (
                         <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
                            <Bot className="w-12 h-12 mb-4" />
                            <p>Your answer will appear here after you ask a question.</p>
                        </div>
                    )}
                </ScrollArea>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
