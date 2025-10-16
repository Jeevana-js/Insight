
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb, Loader2, AlertCircle } from 'lucide-react';
import { summarizeChapter, type SummarizeChapterOutput } from '@/ai/flows/summarize-chapter';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';

export default function AISummaryClient({ chapterContent }: { chapterContent: string }) {
  const [summaryData, setSummaryData] = useState<SummarizeChapterOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSummary = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await summarizeChapter({ chapterContent });
      setSummaryData(response);
    } catch (e) {
      console.error(e);
      setError("Could not generate AI summary at this time. Please try refreshing the page.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSummary();
  }, [chapterContent]);

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex items-center justify-center h-40">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      );
    }

    if (error) {
      return (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>
            {error}
            <Button variant="secondary" size="sm" onClick={fetchSummary} className="mt-2">
              Try Again
            </Button>
          </AlertDescription>
        </Alert>
      );
    }

    if (summaryData && summaryData.summary.length > 0) {
      return (
        <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
          {summaryData.summary.map((point, index) => (
            <li key={`summary-${index}`}>{point}</li>
          ))}
        </ul>
      );
    }

    return <p className="text-muted-foreground">No summary available for this section.</p>;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="w-6 h-6 text-primary" />
          <span>AI Summary & Highlights</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {renderContent()}
      </CardContent>
    </Card>
  );
}
