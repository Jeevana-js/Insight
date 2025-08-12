
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Pencil, Upload, Camera } from 'lucide-react';

export default function HomeworkPage() {
  return (
    <div>
      <header className="mb-8">
        <h1 className="text-3xl font-bold font-headline">Homework Helper</h1>
        <p className="text-muted-foreground">Get AI assistance for Class 10 Social homework</p>
      </header>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Pencil className="w-6 h-6" />
            <span>Ask Your Question</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="Type your homework question here... (e.g., 'Solve this math problem', 'Explain this concept', 'Help me with this essay')"
            className="min-h-[120px] text-base"
          />
          <div className="mt-4 flex flex-col sm:flex-row gap-2">
            <Button>
              Get AI Help
            </Button>
            <Button variant="outline">
              <Upload className="mr-2" />
              Upload Image
            </Button>
            <Button variant="outline">
              <Camera className="mr-2" />
              Take Photo
            </Button>
          </div>
        </CardContent>
      </Card>

      <section className="mt-8">
        <h2 className="text-2xl font-bold font-headline mb-4">Recent Homework</h2>
        <div className="text-center text-muted-foreground py-12 border rounded-lg">
            <p>No recent activity.</p>
        </div>
      </section>
    </div>
  )
}
