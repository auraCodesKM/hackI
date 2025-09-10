import { getReceiptById } from '@/lib/api';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { format } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Hash, ExternalLink, ArrowLeft } from 'lucide-react';
import DisputeModal from '@/components/dispute-modal';
import ConfirmButton from './_components/confirm-button';

export default async function ReceiptDetailPage({ params }: { params: { id: string } }) {
  const receipt = await getReceiptById(params.id);

  if (!receipt) {
    notFound();
  }
  
  const googleMapsUrl = `https://www.google.com/maps?q=${receipt.gps.latitude},${receipt.gps.longitude}`;

  return (
    <div className="p-4 space-y-4">
      <Link href="/beneficiary" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-2">
          <ArrowLeft className="h-4 w-4" />
          Back to All Receipts
      </Link>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl flex justify-between items-center">
            <span>Receipt Details</span>
            <Badge variant="outline" className="capitalize text-base">{receipt.status.toLowerCase()}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative w-full aspect-[3/4] rounded-lg overflow-hidden mb-4 border">
            <Image
              src={receipt.photoUrl}
              alt={`Receipt ${receipt.receiptId}`}
              fill
              className="object-cover"
              data-ai-hint="receipt document"
            />
          </div>
          <div className="space-y-3 text-lg">
            <p><strong>Dealer:</strong> {receipt.dealerName}</p>
            <p><strong>Date:</strong> {format(new Date(receipt.timestamp), 'PPPp')}</p>
            
            <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary"/>
                <Link href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-1">
                    View Location <ExternalLink className="h-4 w-4" />
                </Link>
            </div>

            {receipt.txHash && (
                 <div className="flex items-center gap-2">
                    <Hash className="h-5 w-5 text-primary"/>
                    <Link href={receipt.explorerUrl || '#'} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-1 truncate">
                        <span className="truncate">Tx: {receipt.txHash}</span>
                        <ExternalLink className="h-4 w-4 flex-shrink-0" />
                    </Link>
                </div>
            )}
            {receipt.notes && <p><strong>Notes:</strong> {receipt.notes}</p>}
            {receipt.status === 'FLAGGED' && receipt.flagReason && (
              <div className="p-3 bg-destructive/10 rounded-lg">
                  <p className="font-bold text-destructive">Issue Reported:</p>
                  <p className="text-destructive/90">{receipt.flagReason}</p>
                  {receipt.evidencePhotoUrl && (
                       <div className="mt-2">
                           <Image src={receipt.evidencePhotoUrl} alt="Evidence" width={100} height={100} className="rounded-md" />
                       </div>
                  )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
      
      {['ANCHORED', 'PENDING'].includes(receipt.status) && (
        <div className="grid grid-cols-2 gap-4">
          <DisputeModal receipt={receipt}/>
          <ConfirmButton receiptId={receipt.receiptId} beneficiaryId={receipt.beneficiaryId}/>
        </div>
      )}

      {['CONFIRMED', 'FLAGGED', 'INVALID'].includes(receipt.status) && (
         <p className="text-center text-muted-foreground p-4 bg-card rounded-md">
            This receipt has been {receipt.status.toLowerCase()}. No further actions are needed.
        </p>
      )}

    </div>
  );
}
