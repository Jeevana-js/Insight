
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { getAuth, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { app } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Loader2, GraduationCap } from 'lucide-react';
import Image from 'next/image';

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();
  const auth = getAuth(app);
  const provider = new GoogleAuthProvider();

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    try {
      await signInWithPopup(auth, provider);
      toast({
        title: 'Login Successful',
        description: 'Welcome to InsightsLM!',
      });
      router.push('/dashboard');
    } catch (error: any) {
      console.error("Google Sign-In Error:", error);
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: error.message || "Could not sign in with Google. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative w-full h-screen">
      <Image
        src="https://placehold.co/1920x1080.png"
        data-ai-hint="library learning"
        alt="Background"
        layout="fill"
        objectFit="cover"
        className="dark:brightness-[0.3] dark:grayscale"
      />
      <div className="relative z-10 flex items-center justify-center h-full bg-black/50">
        <div className="mx-auto grid w-[350px] gap-6 text-center text-white p-8 rounded-lg bg-background/80 backdrop-blur-sm">
          <div className="grid gap-2">
            <GraduationCap className="h-12 w-12 mx-auto text-primary" />
            <h1 className="text-3xl font-bold font-headline text-foreground">Unlock Your Potential with InsightsLM</h1>
            <p className="text-balance text-muted-foreground">
              Your AI-powered partner for mastering the Samacheer Kalvi curriculum.
            </p>
          </div>
          <div className="grid gap-4">
             <Button onClick={handleGoogleLogin} disabled={isLoading} size="lg" className="w-full">
              {isLoading ? (
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              ) : (
                'Try InsightsLM with Google'
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
