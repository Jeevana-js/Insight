
"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb } from 'lucide-react';

export default function AISummaryClient({ summary }: { summary: string }) {

  const renderContent = () => {
    if (!summary) {
        return <p className="text-muted-foreground">No summary available for this section.</p>;
    }
    const summaryPoints = summary.split('\n').filter(p => p.trim() !== '');
    return (
        <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
          {summaryPoints.map((point, index) => (
            <li key={`summary-${index}`}>{point}</li>
          ))}
        </ul>
      );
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
