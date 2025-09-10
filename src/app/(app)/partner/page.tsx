import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { UploadCloud } from 'lucide-react';

export default function PartnerDashboard() {
  return (
    <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-background">
      <div className="flex flex-col items-center justify-center space-y-6">
          <div className="p-6 bg-primary/10 rounded-full">
            <UploadCloud className="h-16 w-16 text-primary" />
          </div>
          <h2 className="text-3xl font-bold font-headline">Ready for a new delivery?</h2>
          <p className="text-muted-foreground max-w-sm">
            Start a new delivery by scanning the beneficiary's QR code and uploading the receipt photo.
          </p>
          <Button asChild size="lg" className="h-16 w-full max-w-xs text-xl">
            <Link href="/partner/upload">Start New Delivery</Link>
          </Button>
      </div>
    </div>
  );
}
