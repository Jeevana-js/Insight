
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Maximize,
  Minus,
  Plus,
  RefreshCw,
  Search,
  ArrowUp,
  ArrowDown,
} from 'lucide-react';

export default function TextbooksPage() {
  const [pageNumber, setPageNumber] = useState(1);
  const totalPages = 280;

  return (
    <div className="flex flex-col h-full">
      <Card className="flex-grow flex flex-col">
        <CardHeader className="flex-row items-center justify-between">
          <div className="flex items-center gap-4">
            <FileText className="w-8 h-8 text-primary" />
            <div>
              <CardTitle className="font-headline text-xl">Tamil Nadu Class 10 Social Science Textbook</CardTitle>
              <CardDescription>Official textbook from Tamil Nadu State Board (2024-25 Edition)</CardDescription>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon">
              <Maximize className="w-4 h-4" />
            </Button>
            <Button>
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
          </div>
        </CardHeader>
        <CardContent className="flex-grow flex flex-col p-0">
          <div className="bg-muted/50 border-y px-4 py-2 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                disabled={pageNumber <= 1}
                onClick={() => setPageNumber(p => p - 1)}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  value={pageNumber}
                  onChange={(e) => {
                    const val = parseInt(e.target.value);
                    if (val > 0 && val <= totalPages) setPageNumber(val);
                  }}
                  className="w-16 text-center h-9"
                />
                <span>of {totalPages}</span>
              </div>
              <Button
                variant="outline"
                size="icon"
                disabled={pageNumber >= totalPages}
                onClick={() => setPageNumber(p => p + 1)}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
            <div className='flex items-center gap-2'>
              <Button variant="outline" size="icon">
                <ArrowUp className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon">
                <ArrowDown className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex items-center gap-2">
                <Button variant="outline" size="icon">
                    <Minus className="w-4 h-4" />
                </Button>
                <span className="text-sm font-medium w-16 text-center">100%</span>
                <Button variant="outline" size="icon">
                    <Plus className="w-4 h-4" />
                </Button>
                 <Button variant="outline" size="icon">
                    <RefreshCw className="w-4 h-4" />
                </Button>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search in textbook..." className="pl-10 w-64 h-9" />
            </div>
          </div>
          <div className="flex-grow bg-secondary/20 flex items-center justify-center p-4">
            <div className="w-full h-full bg-background rounded-md shadow-inner flex items-center justify-center text-muted-foreground">
              <p>PDF viewer placeholder</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
