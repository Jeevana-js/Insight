
"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { onAuthStateChanged, User, signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useRouter, usePathname } from 'next/navigation';
import { Loader2 } from 'lucide-react';

type AuthContextType = {
  user: User | null;
  loading: boolean;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
      if (user && pathname === '/login') {
        router.push('/select-class');
      } else if (!user && pathname !== '/login') {
        router.push('/login');
      }
    });

    return () => unsubscribe();
  }, [user, pathname, router]);

  const logout = async () => {
    await signOut(auth);
    setUser(null); // Explicitly set user to null on logout
    router.push('/login');
  };

  return (
    <AuthContext.Provider value={{ user, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const ProtectRoute = ({ children }: { children: ReactNode }) => {
    const { user, loading } = useAuth();
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
      // This effect only handles the case where a user is not logged in
      // and tries to access a protected route.
      // The redirect on successful login is handled by the AuthProvider.
      if (!loading && !user && pathname !== '/login') {
        router.push('/login');
      }
    }, [user, loading, router, pathname]);

    // While loading, or if the user is not authenticated and on a protected page,
    // show a loading spinner. The useEffect above will handle the redirect.
    if (loading || (!user && pathname !== '/login')) {
        return (
          <div className="flex h-screen w-screen items-center justify-center bg-background">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
        );
    }
    
    // If the user is authenticated, show the children.
    // If on the login page, the AuthProvider will redirect away.
    if (user || pathname === '/login') {
        return <>{children}</>;
    }

    return null; // Should be covered by the loader and redirect logic
};
