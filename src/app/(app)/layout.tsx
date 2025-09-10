'use client';

import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import TopBar from '@/components/layout/top-bar';
import BottomNav from '@/components/layout/bottom-nav';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace('/login');
    }
  }, [user, isLoading, router]);

  if (isLoading || !user) {
    return <div className="h-screen w-screen flex items-center justify-center bg-background"><p>Loading...</p></div>;
  }

  return (
    <div className="flex flex-col h-screen">
      <TopBar />
      <main className="flex-grow overflow-y-auto pb-20 bg-background">
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
