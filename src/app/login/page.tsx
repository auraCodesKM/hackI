'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Leaf } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const { signIn, isLoading } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      signIn(email);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-secondary/30 p-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit">
            <Leaf className="h-10 w-10 text-primary" />
          </div>
          <CardTitle className="text-3xl font-headline text-primary">RationChain</CardTitle>
          <CardDescription>Sign in to access the platform</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12 text-lg"
              />
            </div>
            <Button type="submit" className="w-full h-12 text-lg" disabled={isLoading}>
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Sign In'}
            </Button>
          </form>
          <div className="mt-6 text-center text-sm text-muted-foreground">
            <p className="font-bold mb-2">Use demo accounts:</p>
            <ul className="list-none space-y-1">
              <li><Button variant="link" size="sm" className="p-0 h-auto" onClick={() => setEmail('coordinator@test.app')}>coordinator@test.app</Button></li>
              <li><Button variant="link" size="sm" className="p-0 h-auto" onClick={() => setEmail('partner@test.app')}>partner@test.app</Button></li>
              <li><Button variant="link" size="sm" className="p-0 h-auto" onClick={() => setEmail('beneficiary@test.app')}>beneficiary@test.app</Button></li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
