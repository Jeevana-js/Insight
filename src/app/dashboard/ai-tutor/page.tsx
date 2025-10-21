
"use client";

import { useState, useEffect } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { askAiTutor } from './actions';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Bot, Loader2, Send, User } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { subjects, Subject } from '@/lib/data';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';

type Message = {
  role: 'user' | 'assistant';
  content: string;
};

const formSchema = z.object({
  question: z.string().min(5, "Question must be at least 5 characters."),
});
type FormValues = z.infer<typeof formSchema>;

export default function AITutorPage() {
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Set Social Science as the default subject on load
    const socialScience = subjects.find(s => s.slug === 'social-science');
    if (socialScience) {
      setSelectedSubject(socialScience);
    }
  }, []);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  const handleSubjectChange = (slug: string) => {
    const subject = subjects.find(s => s.slug === slug);
    setSelectedSubject(subject || null);
    setMessages([]);
  };

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    if (!selectedSubject) return;

    setIsLoading(true);
    const userMessage: Message = { role: 'user', content: data.question };
    setMessages((prev) => [...prev, userMessage]);
    reset();

    try {
      // The client now calls the server action, which handles all the backend logic.
      const response = await askAiTutor({
        question: data.question,
      });

      if (response.error) {
        if (response.error === 'quota_exceeded') {
          toast({
            variant: "destructive",
            title: "Limit Reached",
            description: "You have reached the request limit. Please try again later.",
          });
        } else {
           // This was causing the second, generic error toast.
           // By throwing an error here, it gets caught by the catch block below.
           // We can show the toast directly instead.
            toast({
                variant: "destructive",
                title: "Error",
                description: response.error,
            });
        }
      } else {
        const assistantMessage: Message = { 
          role: 'assistant', 
          content: response.answer || "I could not find an answer in the provided textbook content for that question.",
        };
        setMessages((prev) => [...prev, assistantMessage]);
      }

    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not get an answer. Please try again.",
      });
      // Do not remove user message on error, so they can see their question
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSubmit(onSubmit)();
    }
  };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader className="flex flex-row justify-between items-center">
        <div>
            <CardTitle className="font-headline text-2xl">AI Tutor</CardTitle>
            <p className="text-muted-foreground">Powered by InsightsLM</p>
        </div>
         <Badge variant={selectedSubject ? 'default' : 'secondary'}>
            {selectedSubject ? 'Online' : 'Offline'}
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="mb-4">
            <label className="text-sm font-medium text-muted-foreground mb-2 block">Subject</label>
            <Select onValueChange={handleSubjectChange} value={selectedSubject?.slug}>
                <SelectTrigger className="w-full md:w-1/3">
                    <SelectValue placeholder="Select a subject" />
                </SelectTrigger>
                <SelectContent>
                    {subjects.map(subject => (
                        <SelectItem key={subject.slug} value={subject.slug}>
                            <div className="flex items-center gap-2">
                                <subject.icon className="w-4 h-4" />
                                {subject.name}
                            </div>
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
        <ScrollArea className="h-[50vh] w-full rounded-md border p-4 pr-6">
          <div className="space-y-6">
            {messages.length === 0 && (
              <div className="flex items-start gap-4">
                  <Avatar>
                    <AvatarFallback><Bot /></AvatarFallback>
                  </Avatar>
                  <div className="max-w-md rounded-lg p-3 bg-secondary text-secondary-foreground">
                    <p className="whitespace-pre-wrap">{selectedSubject ? `Hello! I'm your AI tutor. I'm ready to answer your questions about ${selectedSubject.name}.` : "Hello! Please select a subject to get started."}</p>
                </div>
              </div>
            )}
            {messages.map((message, index) => (
              <div
                key={index}
                className={cn(
                  "flex items-start gap-4",
                  message.role === 'user' ? "justify-end" : "justify-start"
                )}
              >
                {message.role === 'assistant' && (
                  <Avatar>
                    <AvatarFallback><Bot /></AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={cn(
                    "max-w-xl rounded-lg p-3",
                    message.role === 'user'
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground"
                  )}
                >
                  <p className="whitespace-pre-wrap">{message.content}</p>
                </div>
                {message.role === 'user' && (
                  <Avatar>
                    <AvatarFallback><User /></AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex items-start gap-4 justify-start">
                <Avatar>
                  <AvatarFallback><Bot /></AvatarFallback>
                </Avatar>
                <div className="max-w-md rounded-lg p-3 bg-secondary text-secondary-foreground">
                  <Loader2 className="w-5 h-5 animate-spin" />
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter>
        <form onSubmit={handleSubmit(onSubmit)} className="flex w-full items-start gap-2">
          <div className="flex-1">
            <Input
              {...register('question')}
              onKeyDown={handleKeyDown}
              placeholder={selectedSubject ? `Ask anything from ${selectedSubject.name}...` : 'Please select a subject first'}
              disabled={isLoading || !selectedSubject}
              className="bg-card"
            />
            {errors.question && <p className="text-sm text-destructive mt-1">{errors.question.message}</p>}
          </div>
          <Button type="submit" disabled={isLoading || !selectedSubject} size="icon" aria-label="Send message">
            {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}
