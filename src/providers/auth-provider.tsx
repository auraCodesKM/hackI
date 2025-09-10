'use client';

import { useState, useEffect, useCallback } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { AuthContext } from '@/hooks/use-auth';
import type { User, Role } from '@/lib/types';
import { MOCK_USERS } from '@/lib/mock-users';

const getRedirectPath = (role: Role) => {
  switch (role) {
    case 'coordinator':
      return '/coordinator';
    case 'partner':
      return '/partner';
    case 'beneficiary':
      return '/beneficiary';
    default:
      return '/';
  }
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('rationchain_user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error('Failed to parse user from localStorage', error);
      localStorage.removeItem('rationchain_user');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const signIn = useCallback(async (email: string) => {
    setIsLoading(true);
    const matchedUser = MOCK_USERS.find((u) => u.email.toLowerCase() === email.toLowerCase());
    
    if (matchedUser) {
      setUser(matchedUser);
      localStorage.setItem('rationchain_user', JSON.stringify(matchedUser));
      router.push(getRedirectPath(matchedUser.role));
    } else {
      // For demo purposes, create a temporary beneficiary user
      const tempUser: User = {
          id: `temp-${Date.now()}`,
          email,
          name: email.split('@')[0],
          role: 'beneficiary',
      }
      setUser(tempUser);
      localStorage.setItem('rationchain_user', JSON.stringify(tempUser));
      router.push(getRedirectPath('beneficiary'));
    }
    setIsLoading(false);
  }, [router]);

  const signOut = useCallback(() => {
    setUser(null);
    localStorage.removeItem('rationchain_user');
    router.push('/');
  }, [router]);

  const switchRole = useCallback((role: Role) => {
    const newUser = MOCK_USERS.find((u) => u.role === role);
    if(newUser) {
        setUser(newUser);
        localStorage.setItem('rationchain_user', JSON.stringify(newUser));
        router.push(getRedirectPath(role));
    }
  }, [router]);

  // Route protection
  useEffect(() => {
    if (isLoading) return;

    const isAppRoute = pathname.startsWith('/(app)') || ['/coordinator', '/partner', '/beneficiary', '/profile'].some(p => pathname.startsWith(p));
    
    if (!user && isAppRoute) {
      router.push('/login');
    } else if (user && (pathname === '/login' || (isAppRoute && !pathname.startsWith(getRedirectPath(user.role)) && !pathname.startsWith('/profile') ) )) {
      // Redirect if user is on a page not matching their role
      // But allow access to profile
      const userBasePath = getRedirectPath(user.role);
      if (!pathname.startsWith(userBasePath) && !pathname.startsWith('/profile')) {
         router.push(userBasePath);
      }
    }
  }, [user, isLoading, pathname, router]);


  return (
    <AuthContext.Provider value={{ user, isLoading, signIn, signOut, switchRole }}>
      {isLoading ? <div className="h-screen w-screen flex items-center justify-center bg-background"><p>Loading...</p></div> : children}
    </AuthContext.Provider>
  );
}
