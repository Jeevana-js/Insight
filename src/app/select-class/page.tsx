import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookMarked } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function SelectClassPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 bg-background">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold font-headline">
          Select Your Class
        </h1>
        <p className="mt-2 text-muted-foreground">
          Choose your class to begin your learning journey.
        </p>
      </header>

      <div className="max-w-xs w-full">
        <Link href="/dashboard" className="group">
          <Card className="transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1 hover:border-primary">
            <CardHeader>
              <div className="flex flex-col items-center gap-4">
                <div className="p-4 rounded-full bg-primary/10 text-primary">
                  <BookMarked className="w-16 h-16" />
                </div>
                <CardTitle className="font-headline text-4xl">Class 10</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="text-center">
                <Button className="w-full font-bold">
                    Go to Dashboard
                </Button>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}
