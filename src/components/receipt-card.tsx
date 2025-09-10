import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Receipt, Role } from '@/lib/types';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

interface ReceiptCardProps {
  receipt: Receipt;
  userRole: Role;
}

const statusVariantMap: { [key in Receipt['status']]: 'default' | 'secondary' | 'destructive' | 'outline' } = {
    PENDING: 'secondary',
    ANCHORED: 'default',
    CONFIRMED: 'default',
    FLAGGED: 'destructive',
    INVALID: 'destructive'
};

const statusOutlineMap: { [key in Receipt['status']]?: string } = {
    ANCHORED: 'border-green-500',
    CONFIRMED: 'border-blue-500',
};

export default function ReceiptCard({ receipt, userRole }: ReceiptCardProps) {
  const viewPath = userRole === 'beneficiary' ? `/beneficiary/receipt/${receipt.receiptId}` : '#';

  const cardContent = (
    <Card className="overflow-hidden hover:shadow-md transition-shadow">
      <div className="flex">
        <div className="w-1/3 relative">
          <Image
            src={receipt.photoUrl}
            alt={`Receipt ${receipt.receiptId}`}
            width={150}
            height={200}
            className="object-cover h-full"
            data-ai-hint="receipt document"
          />
        </div>
        <div className="w-2/3">
          <CardHeader className="p-3">
            <div className="flex justify-between items-start">
              <CardTitle className="text-base font-bold">
                {receipt.dealerName}
              </CardTitle>
              <Badge variant={statusVariantMap[receipt.status]} className={cn('capitalize', statusOutlineMap[receipt.status])}>
                {receipt.status.toLowerCase()}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="p-3 pt-0 text-sm text-muted-foreground">
            <p>ID: {receipt.receiptId}</p>
            <p>{format(new Date(receipt.timestamp), 'MMM d, yyyy, h:mm a')}</p>
            <p>Beneficiary: {receipt.beneficiaryId}</p>
          </CardContent>
        </div>
      </div>
    </Card>
  );

  if (userRole === 'beneficiary') {
      return <Link href={`/beneficiary/receipt/${receipt.receiptId}`}>{cardContent}</Link>
  }

  return cardContent;
}
