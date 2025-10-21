import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black text-white">
      <div className="text-center">
        <div className="flex items-center justify-center gap-4">
          <h1 className="text-4xl font-bold tracking-tight">404</h1>
          <div className="h-10 w-px bg-gray-500"></div>
          <p className="text-lg text-gray-400">This page could not be found.</p>
        </div>
        <Button asChild variant="outline" className="mt-8 bg-transparent text-white hover:bg-white hover:text-black">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Go back home
          </Link>
        </Button>
      </div>
    </div>
  );
}
