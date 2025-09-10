import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Map, UploadCloud } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-headline font-bold text-primary">RationChain</h1>
        <Button asChild>
          <Link href="/login">Sign In</Link>
        </Button>
      </header>

      <main className="flex-grow">
        <section className="bg-background text-center py-16 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary tracking-tight">
              RationChain
            </h1>
            <p className="mt-4 text-xl md:text-2xl text-foreground/80 max-w-3xl mx-auto font-headline">
              Transparent Food Distribution
            </p>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
              Photo + GPS proof anchored on-chain. Simple mobile app for
              dealers, citizens, and coordinators.
            </p>
            <div className="mt-8">
              <Button size="lg" asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/login">Sign in with Google</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-secondary/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <Card>
                <CardHeader>
                  <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit">
                    <UploadCloud className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="font-headline">Scan & Upload</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Delivery partners can easily scan a QR code and snap a photo to create immutable proof of delivery.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit">
                    <CheckCircle className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="font-headline">Immutable Proof</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Every delivery is recorded on-chain, creating a tamper-proof audit trail accessible to all stakeholders.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit">
                    <Map className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="font-headline">Live Dashboard</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Coordinators get a real-time map-based view of all deliveries, with tools to resolve issues instantly.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-background border-t">
        <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} RationChain. All rights reserved.</p>
          <div className="flex justify-center gap-4 mt-4">
            <Link href="#" className="hover:text-primary">GitHub</Link>
            <Link href="#" className="hover:text-primary">Demo Video</Link>
            <Link href="#" className="hover:text-primary">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
