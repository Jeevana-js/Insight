import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Book, CheckCircle, Copy, Play, Target, TrendingUp } from 'lucide-react';

export default function QuizzesPage() {
  return (
    <div className="max-w-7xl mx-auto">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline">Quiz Generator</h1>
        <p className="text-muted-foreground mt-2">
          Test your knowledge with AI-generated questions from your textbook
        </p>
      </header>

      <Card className="mb-8">
        <CardHeader className="flex-row items-center gap-4">
            <Target className="w-6 h-6 text-primary"/>
            <CardTitle className="font-headline text-xl">Quiz Settings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
            <div>
              <label className="text-sm font-medium text-muted-foreground mb-2 block">Subject</label>
              <Select defaultValue="social-science">
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a subject" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="social-science">Social Science</SelectItem>
                  <SelectItem value="science">Science</SelectItem>
                  <SelectItem value="mathematics">Mathematics</SelectItem>
                  <SelectItem value="english">English</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground mb-2 block">Number of Questions</label>
              <Select defaultValue="10">
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select number of questions" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="10">10 Questions</SelectItem>
                  <SelectItem value="20">20 Questions</SelectItem>
                  <SelectItem value="30">30 Questions</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground mb-2 block">Topic (Optional)</label>
              <Select defaultValue="all">
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a topic" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Topics</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
           <div className="mt-6 flex justify-center">
              <Button size="lg">
                <Play className="mr-2" /> Start Quiz
              </Button>
            </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6 flex items-start gap-4">
            <div className="p-3 rounded-md bg-blue-500/10 text-blue-400">
                <Copy className="w-6 h-6" />
            </div>
            <div>
              <p className="text-3xl font-bold">100+</p>
              <p className="text-muted-foreground text-sm">Available Questions</p>
               <p className="text-xs text-muted-foreground/80 mt-1">From official textbook</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-start gap-4">
             <div className="p-3 rounded-md bg-green-500/10 text-green-400">
                <CheckCircle className="w-6 h-6" />
            </div>
            <div>
              <p className="text-3xl font-bold">27</p>
              <p className="text-muted-foreground text-sm">Topics Covered</p>
               <p className="text-xs text-muted-foreground/80 mt-1">All syllabus topics</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-start gap-4">
             <div className="p-3 rounded-md bg-purple-500/10 text-purple-400">
                <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <p className="text-3xl font-bold">SSLC</p>
              <p className="text-muted-foreground text-sm">Difficulty</p>
              <p className="text-xs text-muted-foreground/80 mt-1">Board exam level</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
