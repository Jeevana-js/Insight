
'use client';
import { Sidebar, SidebarProvider, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset } from '@/components/ui/sidebar';
import Link from 'next/link';
import { ArrowLeft, Book, Bot, FileQuestion, Home, ListTodo, User, Settings, LogOut, ChevronDown, Trophy, Target, Clock, Star, Calendar, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useProgress } from '@/hooks/use-progress';
import { subjects } from '@/lib/data';
import { useMemo } from 'react';

const navItems = [
    { name: 'Subjects', href: '/dashboard', icon: Home },
    { name: 'AI Tutor', href: '/dashboard/ai-tutor', icon: Bot },
    { name: 'Quizzes', href: '/dashboard/quizzes', icon: FileQuestion },
    { name: 'Textbooks', href: '/dashboard/textbooks', icon: Book },
    { name: 'Homework', href: '/dashboard/homework', icon: ListTodo },
    { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

const UserProfileCard = () => {
    const { completedLessons, isLoaded } = useProgress();
    const socialScience = subjects.find(s => s.slug === 'social-science');

    const { totalLessons, progressPercentage } = useMemo(() => {
        if (!socialScience) return { totalLessons: 0, progressPercentage: 0 };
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

        const total = topics.length;
        
        const completedCount = Object.keys(completedLessons).filter(id => id.startsWith('social-science-') && completedLessons[id]).length;
        const percentage = total > 0 ? Math.round((completedCount / total) * 100) : 0;
        
        return { totalLessons: total, progressPercentage: percentage };

    }, [socialScience, completedLessons]);

    if (!isLoaded) {
        return <div className="p-4 bg-card text-card-foreground rounded-lg w-80">Loading...</div>;
    }

    return (
        <div className="p-4 bg-card text-card-foreground rounded-lg w-80">
            <div className="flex items-center gap-4">
                <Avatar className="h-12 w-12">
                    <AvatarImage src="https://placehold.co/100x100.png" />
                    <AvatarFallback>DS</AvatarFallback>
                </Avatar>
                <div>
                    <p className="font-bold text-lg">Demo Student</p>
                    <p className="text-sm text-muted-foreground">student@demo.com</p>
                </div>
            </div>
            <Separator className="my-4" />
            <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                <div className="flex items-center gap-2">
                    <Book className="w-4 h-4 text-muted-foreground" />
                    <span>Class 10</span>
                </div>
                 <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span>0 day streak</span>
                </div>
            </div>
            <div>
                <div className="flex justify-between items-center mb-1">
                    <p className="text-sm font-medium">Overall Progress</p>
                    <p className="text-sm font-bold">{progressPercentage}%</p>
                </div>
                <Progress value={progressPercentage} />
            </div>
            <Separator className="my-4" />
            <div className="grid grid-cols-3 gap-2 text-center mb-4">
                <div>
                    <div className="p-2 bg-yellow-400/10 rounded-md inline-block mb-1">
                        <Trophy className="w-6 h-6 text-yellow-500" />
                    </div>
                    <p className="font-bold">3</p>
                    <p className="text-xs text-muted-foreground">Achievements</p>
                </div>
                 <div>
                    <div className="p-2 bg-green-400/10 rounded-md inline-block mb-1">
                        <Target className="w-6 h-6 text-green-500" />
                    </div>
                    <p className="font-bold">35</p>
                    <p className="text-xs text-muted-foreground">Quizzes Done</p>
                </div>
                <div>
                    <div className="p-2 bg-blue-400/10 rounded-md inline-block mb-1">
                        <Clock className="w-6 h-6 text-blue-500" />
                    </div>
                    <p className="font-bold">24h</p>
                    <p className="text-xs text-muted-foreground">Study Time</p>
                </div>
            </div>
            <Separator className="my-4" />
            <div>
                <p className="font-semibold mb-2">Subject Progress</p>
                <div className="space-y-3">
                    <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-muted-foreground" />
                        <span className="w-32 text-sm">Social Science</span>
                        <Progress value={progressPercentage} className="flex-1" />
                        <span className="text-sm font-bold">{progressPercentage}%</span>
                    </div>
                </div>
            </div>
            <Separator className="my-4" />
            <div>
                <p className="font-semibold mb-2">Recent Achievements</p>
                <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                        <Star className="w-4 h-4 text-yellow-500" />
                        <span>First Quiz</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Star className="w-4 h-4 text-yellow-500" />
                        <span>Study Streak</span>
                    </div>
                </div>
            </div>

            <Separator className="my-4" />
            <div className="flex gap-2">
                <Button variant="outline" className="w-full" asChild>
                    <Link href="/dashboard/settings"><Settings className="mr-2" /> Settings</Link>
                </Button>
                <Button variant="destructive" className="w-full" asChild>
                    <Link href="/login"><LogOut className="mr-2" /> Logout</Link>
                </Button>
            </div>
        </div>
    );
}


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  return (
    <SidebarProvider>
        <Sidebar>
            <SidebarContent>
                <SidebarHeader>
                    <Button asChild variant="ghost" className="justify-start">
                        <Link href="/select-class">
                            <ArrowLeft />
                            Back to Classes
                        </Link>
                    </Button>
                </SidebarHeader>
                <SidebarMenu>
                    {navItems.map((item) => (
                        <SidebarMenuItem key={item.name}>
                            <SidebarMenuButton asChild isActive={pathname === item.href}>
                                <Link href={item.href}>
                                    <item.icon />
                                    {item.name}
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </SidebarContent>
        </Sidebar>
        <SidebarInset>
            <header className="flex items-center justify-between p-4 border-b">
                <div>
                     {/* Placeholder for breadcrumbs or page title if needed */}
                </div>
                <div className="flex items-center gap-4">
                    <Badge variant="outline">2024-25 Syllabus</Badge>
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button variant="ghost" className="flex items-center gap-2">
                                <Avatar className="h-8 w-8">
                                    <AvatarImage src="https://placehold.co/100x100.png" />
                                    <AvatarFallback>DS</AvatarFallback>
                                </Avatar>
                                <span className="font-medium">Demo Student</span>
                                <ChevronDown className="h-4 w-4 text-muted-foreground" />
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="end">
                           <UserProfileCard />
                        </PopoverContent>
                    </Popover>
                </div>
            </header>
            <div className="p-4 sm:p-6 md:p-8">
                 {children}
            </div>
        </SidebarInset>
    </SidebarProvider>
  );
}
