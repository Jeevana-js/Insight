
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, ClipboardList } from 'lucide-react';

export default function HomeworkPage() {
  return (
    <div>
        <header className="mb-8">
            <h1 className="text-3xl font-bold font-headline">Homework</h1>
            <p className="text-muted-foreground">Track your assignments and due dates.</p>
        </header>
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <ClipboardList className="w-6 h-6" />
                    <span>Upcoming Assignments</span>
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-center text-muted-foreground py-12">
                    <p>No homework assignments... yet!</p>
                </div>
            </CardContent>
        </Card>
    </div>
  )
}
