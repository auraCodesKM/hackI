'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { Home, MapPin, UploadCloud, History, UserCircle, LayoutGrid, Users } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Role } from '@/lib/types';

const navLinks = {
  coordinator: [
    { href: '/coordinator', label: 'Dashboard', icon: LayoutGrid },
    { href: '/coordinator/dealers', label: 'Dealers', icon: Users },
    { href: '/profile', label: 'Profile', icon: UserCircle },
  ],
  partner: [
    { href: '/partner', label: 'Home', icon: Home },
    { href: '/partner/upload', label: 'Upload', icon: UploadCloud },
    { href: '/partner/history', label: 'History', icon: History },
    { href: '/profile', label: 'Profile', icon: UserCircle },
  ],
  beneficiary: [
    { href: '/beneficiary', label: 'Receipts', icon: Home },
    { href: '/profile', label: 'Profile', icon: UserCircle },
  ],
};

export default function BottomNav() {
  const pathname = usePathname();
  const { user } = useAuth();

  if (!user) {
    return null;
  }

  const links = navLinks[user.role as Role] || [];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t z-10">
      <div className="flex justify-around items-center max-w-lg mx-auto h-16">
        {links.map(({ href, label, icon: Icon }) => {
          const isActive = pathname.startsWith(href) && (href !== '/coordinator' || pathname === '/coordinator');
          return (
            <Link key={href} href={href} className="flex-1 text-center p-2">
              <div
                className={cn(
                  'flex flex-col items-center gap-1 transition-colors duration-200',
                  isActive ? 'text-primary' : 'text-muted-foreground'
                )}
              >
                <Icon className="h-6 w-6" />
                <span className="text-xs font-medium">{label}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
