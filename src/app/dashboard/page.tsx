import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Book, DollarSign, Globe, Landmark } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

type SubjectCategory = {
  name: string;
  lessonsCompleted: number;
  lessonsTotal: number;
  nextTopic: string;
  Icon: React.ElementType;
  iconBgColor: string;
  slug: string;
};

const categories: SubjectCategory[] = [
  {
    name: 'History',
    lessonsCompleted: 8,
    lessonsTotal: 10,
    nextTopic: 'World War II',
    Icon: Book,
    iconBgColor: 'bg-red-500',
    slug: 'history'
  },
  {
    name: 'Geography',
    lessonsCompleted: 5,
    lessonsTotal: 7,
    nextTopic: 'Water Resources',
    Icon: Globe,
    iconBgColor: 'bg-green-500',
    slug: 'geography'
  },
  {
    name: 'Civics',
    lessonsCompleted: 4,
    lessonsTotal: 5,
    nextTopic: "India's Foreign Policy",
    Icon: Landmark,
    iconBgColor: 'bg-blue-500',
    slug: 'civics'
  },
  {
    name: 'Economics',
    lessonsCompleted: 3,
    lessonsTotal: 5,
    nextTopic: 'Employment',
    Icon: DollarSign,
    iconBgColor: 'bg-purple-500',
    slug: 'economics'
  },
];

const getProgress = (completed: number, total: number) => (completed / total) * 100;

export default function DashboardPage() {
  return (
    <div className="dark bg-background text-foreground min-h-screen p-4 sm:p-6 md:p-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold font-headline text-center">
          Social Science Subjects
        </h1>
        <p className="text-center text-muted-foreground mt-2">
          Class 10 Tamil Nadu State Board
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {categories.map((category) => {
          const progress = getProgress(category.lessonsCompleted, category.lessonsTotal);
          return (
            <Card key={category.name} className="bg-card/50 shadow-lg border-border/20">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-lg ${category.iconBgColor}`}>
                      <category.Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold">{category.name}</h2>
                      <p className="text-sm text-muted-foreground">
                        {category.lessonsCompleted}/{category.lessonsTotal} lessons completed
                      </p>
                    </div>
                  </div>
                  <span className="text-lg font-bold">{Math.round(progress)}%</span>
                </div>

                <div className="mb-4">
                  <div className="flex justify-between items-center mb-1">
                    <p className="text-sm text-muted-foreground">Progress</p>
                    <p className="text-sm text-muted-foreground">{Math.round(progress)}%</p>
                  </div>
                  <Progress value={progress} className="h-2 bg-muted/20" />
                </div>

                <div className="mb-6 p-4 rounded-md bg-muted/20">
                  <p className="text-sm text-muted-foreground">Next Topic:</p>
                  <h3 className="font-semibold">{category.nextTopic}</h3>
                </div>

                <div className="flex items-center justify-between gap-4">
                   <Button asChild className="w-full bg-primary/80 hover:bg-primary text-primary-foreground">
                     <Link href={`/subjects/social-science`}>
                        <ArrowRight className="mr-2 rotate-180" />
                        Continue
                     </Link>
                   </Button>
                   <Button asChild variant="outline" className="w-full">
                        <Link href={`/subjects/social-science`}>
                            View All
                        </Link>
                   </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
