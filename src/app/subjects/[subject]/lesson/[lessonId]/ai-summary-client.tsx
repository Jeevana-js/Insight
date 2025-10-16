
"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb } from 'lucide-react';

export default function AISummaryClient({ summary, content }: { summary: string, content: string }) {

  const renderContent = () => {
    // If a pre-written summary exists, display it.
    if (summary) {
        const summaryPoints = summary.split('\n').filter(p => p.trim() !== '');
        return (
            <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
              {summaryPoints.map((point, index) => (
                <li key={`summary-${index}`}>{point}</li>
              ))}
            </ul>
          );
    }
    
    // Fallback: If no summary exists, display the raw content.
    if (content) {
        const contentPoints = content.split('\n').filter(p => p.trim() !== '');
        return (
            <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
              {contentPoints.map((point, index) => (
                <li key={`content-${index}`}>{point.split(': ')[1] || point}</li>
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
