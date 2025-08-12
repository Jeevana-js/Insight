
'use client';

import { subjects } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Book, Users, Trophy, Clock, History, Globe, Scale, Banknote, Eye, Play, CheckCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useProgress } from '@/hooks/use-progress';
import { useEffect, useMemo } from 'react';

const categoryIcons: { [key: string]: React.ElementType } = {
  History: History,
  Geography: Globe,
  Civics: Scale,
  Economics: Banknote
};

const stats = [
    { label: 'Subject', value: '1', icon: Book },
    { label: 'Units', value: '4', icon: Users },
    { label: 'Lessons', value: '27', icon: Trophy },
    { label: 'Hours', value: '40+', icon: Clock },
];

export default function DashboardPage() {
  const socialScience = subjects.find(s => s.slug === 'social-science');
  const { completedLessons, isLoaded } = useProgress();

  if (!socialScience) {
    return <div>Social Science subject not found.</div>;
  }

  type Topic = { title: string; content: string; id: string; };
  type CategorizedTopics = { [key: string]: Topic[] };

  const { categorizedTopics, totalLessons } = useMemo(() => {
    const topics = socialScience.textbookContent
      .split('\n\n')
      .map(p => p.trim())
      .filter(p => p)
      .map(p => {
        const lines = p.split('\n');
        const title = lines[0].trim();
        return { title, content: lines.slice(1).join('\n').trim(), id: title.toLowerCase().replace(/\s+/g, '-') };
      })
      .filter(topic => topic.content);
    
    const categorized = topics.reduce((acc: CategorizedTopics, topic) => {
      const [category, ...titleParts] = topic.title.split(' - ');
      const cleanTitle = titleParts.join(' - ');
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push({ ...topic, title: cleanTitle, id: `${socialScience.slug}-${category.toLowerCase().replace(/\s+/g, '-')}-${cleanTitle.toLowerCase().replace(/\s+/g, '-')}` });
      return acc;
    }, {});
    
    return { categorizedTopics: categorized, totalLessons: topics.length };
  }, [socialScience]);

  const completedCount = useMemo(() => {
    return Object.values(completedLessons).filter(val => val).length;
  }, [completedLessons]);
  
  const progressPercentage = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  return (
    <div>
        <header className="mb-8">
            <h1 className="text-3xl font-bold font-headline">Class 10 Dashboard</h1>
            <p className="text-muted-foreground">Samacheer Kalvi Curriculum</p>
        </header>

        <section className="mb-8">
            <h2 className="text-2xl font-bold font-headline mb-4">Class 10 Subjects</h2>
             <p className="text-muted-foreground mb-6">Choose a subject to start your learning journey</p>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map(stat => (
                    <Card key={stat.label}>
                        <CardContent className="p-6 flex items-center gap-4">
                             <div className="p-3 rounded-md bg-primary/10 text-primary">
                                <stat.icon className="w-8 h-8" />
                            </div>
                            <div>
                                <p className="text-3xl font-bold">{stat.value}</p>
                                <p className="text-muted-foreground">{stat.label}</p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>

        <section>
            <Card className="p-6">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-6">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-md bg-primary/10 text-primary">
                            <Book className="w-8 h-8" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold font-headline">{socialScience.name}</h3>
                            <p className="text-muted-foreground">History, Geography, Civics & Economics</p>
                        </div>
                    </div>
                    <Button asChild variant="outline" className="mt-4 sm:mt-0">
                      <Link href={`/subjects/social-science`}>
                          View All
                      </Link>
                    </Button>
                </div>
                <div className="mb-6">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-muted-foreground">Progress</span>
                        <span className="text-sm font-semibold">{progressPercentage}%</span>
                    </div>
                    <Progress value={progressPercentage} />
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
                  {Object.entries(categorizedTopics).map(([category, topics]) => {
                     const CategoryIcon = categoryIcons[category] || Book;
                     const categorySlug = category.toLowerCase().replace(/\s+/g, '-');
                     const completedInCategory = topics.filter(t => completedLessons[t.id]).length;
                     const categoryProgress = topics.length > 0 ? Math.round((completedInCategory / topics.length) * 100) : 0;
                     return (
                      <Card key={category} className="bg-card-foreground/5 p-4 flex flex-col">
                          <CardHeader className="p-2 flex-row items-center gap-3">
                              <CategoryIcon className="w-6 h-6 text-primary"/>
                              <div>
                                  <CardTitle className="text-lg font-headline">{category}</CardTitle>
                                  <p className="text-sm text-muted-foreground">{topics.length} lessons</p>
                              </div>
                          </CardHeader>
                          <CardContent className="p-2 flex-grow">
                              <div className="mb-2">
                                <div className="flex justify-between items-center mb-1">
                                  <span className="text-xs text-muted-foreground">Progress</span>
                                  <span className="text-xs font-semibold">{categoryProgress}%</span>
                                </div>
                                <Progress value={categoryProgress} className="h-2" />
                              </div>
                              <p className="text-base font-medium mb-2">Topics covered:</p>
                              <div className="flex flex-wrap gap-2">
                                  {topics.slice(0, 3).map((topic, i) => (
                                      <Badge key={i} variant={completedLessons[topic.id] ? 'default' : 'secondary'} className="font-normal text-sm">
                                        {completedLessons[topic.id] && <CheckCircle className="w-3 h-3 mr-1"/>}
                                        {topic.title}
                                      </Badge>
                                  ))}
                                  {topics.length > 3 && (
                                      <Badge variant="secondary" className="font-normal text-sm">+{topics.length - 3} more</Badge>
                                  )}
                              </div>
                          </CardContent>
                          <div className="p-2 flex gap-2 mt-4">
                              <Button asChild className="w-full">
                                <Link href={`/subjects/social-science?tab=${categorySlug}`}>
                                  <Play className="mr-2"/> Start
                                </Link>
                              </Button>
                              <Button asChild variant="outline" size="icon">
                                <Link href={`/subjects/social-science?tab=${categorySlug}`}>
                                  <Eye/>
                                </Link>
                              </Button>
                          </div>
                      </Card>
                     );
                  })}
                </div>
            </Card>
        </section>
    </div>
  );
}
