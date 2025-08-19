
'use client';
import Link from 'next/link';
import { ArrowLeft, Book, Bot, FileQuestion, Home, ListTodo, Settings, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePathname, useRouter } from 'next/navigation';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { ProtectRoute } from '@/hooks/use-auth';

const navItems = [
    { name: 'Subjects', href: '/dashboard', icon: Home },
    { name: 'AI Tutor', href: '/dashboard/ai-tutor', icon: Bot },
    { name: 'Quizzes', href: '/dashboard/quizzes', icon: FileQuestion },
    { name: 'Textbooks', href: '/dashboard/textbooks', icon: Book },
    { name: 'Homework', href: '/dashboard/homework', icon: ListTodo },
    { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];


function DashboardLayoutContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const handleTabChange = (value: string) => {
    router.push(value);
  };
  
  const getActiveTab = () => {
    if (pathname.startsWith('/dashboard/quizzes/lesson')) {
      return '/dashboard/quizzes';
    }
    return pathname;
  }

  return (
    <div className="flex flex-col min-h-screen">
       <header className="flex items-center justify-between p-4 border-b">
            <div className="flex items-center gap-2">
                <GraduationCap className="w-5 h-5" />
                <h1 className="font-bold">InsightsLM</h1>
            </div>
            <div className="flex items-center gap-4">
                <Badge variant="outline">2024-25 Syllabus</Badge>
            </div>
        </header>

        <div className="flex justify-center p-4 border-b">
             <Tabs value={getActiveTab()} onValueChange={handleTabChange}>
                <TabsList>
                    {navItems.map((item) => (
                        <TabsTrigger key={item.href} value={item.href} asChild>
                             <Link href={item.href}>
                                <item.icon className="mr-2" />
                                {item.name}
                            </Link>
                        </TabsTrigger>
                    ))}
                </TabsList>
            </Tabs>
        </div>
       
        <main className="flex-1 p-4 sm:p-6 md:p-8">
             {children}
        </main>
    </div>
  );
}


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectRoute>
      <DashboardLayoutContent>{children}</DashboardLayoutContent>
    </ProtectRoute>
  );
}
