
"use client";

import { useState, useEffect } from 'react';
import { summarizeChapter, type SummarizeChapterOutput } from '@/ai/flows/summarize-chapter';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Lightbulb, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function AISummaryClient({ chapterContent }: { chapterContent: string }) {
  const [summaryData, setSummaryData] = useState<SummarizeChapterOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const generateSummary = async () => {
      if (!chapterContent) {
        setError("Chapter content is missing.");
        setIsLoading(false);
        return;
      }
      
      setIsLoading(true);
      setError(null);
      
      try {
        const response = await summarizeChapter({ chapterContent });
        setSummaryData(response);
      } catch (e) {
        console.error("Error generating summary:", e);
        setError("Could not generate AI summary at this time. Please try refreshing the page.");
      } finally {
        setIsLoading(false);
      }
    };

    generateSummary();
  }, [chapterContent]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="w-6 h-6 text-primary" />
          <span>AI Summary & Highlights</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading && (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/6" />
          </div>
        )}
        {error && (
            <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}
        {summaryData && !isLoading && (
          <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
            {summaryData.summary.map((point, index) => (
              <li key={`summary-${index}`}>{point}</li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
