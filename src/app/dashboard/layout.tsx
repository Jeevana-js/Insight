
'use client';
import { Sidebar, SidebarProvider, SidebarTrigger, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset, useSidebar } from '@/components/ui/sidebar';
import Link from 'next/link';
import { ArrowLeft, Book, Bot, FileQuestion, Home, ListTodo } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';


const navItems = [
    { name: 'Subjects', href: '/dashboard', icon: Home },
    { name: 'AI Tutor', href: '/dashboard/ai-tutor', icon: Bot },
    { name: 'Quizzes', href: '/dashboard/quizzes', icon: FileQuestion },
    { name: 'Textbooks', href: '/dashboard/textbooks', icon: Book },
    { name: 'Homework', href: '/dashboard/homework', icon: ListTodo },
];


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
            <div className="p-4 sm:p-6 md:p-8">
                 {children}
            </div>
        </SidebarInset>
    </SidebarProvider>
  );
}
