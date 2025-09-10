'use client';

import { useAuth } from '@/hooks/use-auth';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { ChevronsUpDown } from 'lucide-react';

const isMockMode = process.env.NEXT_PUBLIC_MOCK_MODE === 'true';

export default function TopBar() {
  const { user, switchRole } = useAuth();

  const getPageTitle = () => {
    if (!user) return 'RationChain';
    switch (user.role) {
      case 'coordinator':
        return 'Coordinator Dashboard';
      case 'partner':
        return 'Partner Portal';
      case 'beneficiary':
        return 'My Ration';
      default:
        return 'RationChain';
    }
  };

  return (
    <header className="flex items-center justify-between p-4 bg-card border-b sticky top-0 z-10">
      <h1 className="text-lg font-bold font-headline text-primary">{getPageTitle()}</h1>
      {isMockMode && user && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm">
              Switch Role
              <ChevronsUpDown className="ml-2 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => switchRole('coordinator')}>
              Coordinator
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => switchRole('partner')}>
              Partner
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => switchRole('beneficiary')}>
              Beneficiary
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </header>
  );
}
