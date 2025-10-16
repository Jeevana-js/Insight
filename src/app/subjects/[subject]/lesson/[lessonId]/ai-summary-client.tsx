
"use client";

import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb } from 'lucide-react';

export default function AISummaryClient({ chapterContent }: { chapterContent: string }) {
  const summaryPoints = useMemo(() => {
    if (!chapterContent) {
      return [];
    }
    // Split the content by newlines, filter out empty lines, and trim whitespace.
    return chapterContent.split('\n').filter(point => point.trim() !== '').map(point => point.trim());
  }, [chapterContent]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="w-6 h-6 text-primary" />
          <span>Summary & Highlights</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {summaryPoints.length > 0 ? (
          <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
            {summaryPoints.map((point, index) => (
              <li key={`summary-${index}`}>{point}</li>
            ))}
          </ul>
        ) : (
          <p className="text-muted-foreground">No summary available for this section.</p>
        )}
      </CardContent>
    </Card>
  );
}
