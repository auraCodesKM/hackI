import { getDealers } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { calculateTrustScore } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import Link from 'next/link';

export default async function DealersPage() {
  const dealers = await getDealers();

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-2xl font-bold font-headline">Dealers</h2>
      <div className="space-y-4">
        {dealers.map((dealer) => {
          // Use real metrics for score calculation
          const score = calculateTrustScore({
              totalDeliveries: dealer.totalDeliveries,
              successfulDeliveries: dealer.totalDeliveries - dealer.disputes,
              disputes: dealer.disputes,
              avgTimeliness: 0.9, // mock
              endorsements: 0.5, // mock
          });
          
          return (
            <Card key={dealer.dealerId}>
              <CardHeader>
                <CardTitle className="flex justify-between items-center">
                  <span>{dealer.name}</span>
                  <span className="text-sm font-normal text-muted-foreground">{dealer.dealerId}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                    <div>
                        <div className="flex justify-between items-center mb-1">
                            <span className="text-sm font-medium">Trust Score</span>
                            <span className={`font-bold ${score > 80 ? 'text-green-500' : score > 60 ? 'text-yellow-500' : 'text-red-500'}`}>{score}</span>
                        </div>
                        <Progress value={score} />
                    </div>
                    <div className="text-sm text-muted-foreground grid grid-cols-2 gap-x-4">
                        <p>Total Deliveries: {dealer.totalDeliveries}</p>
                        <p>Disputes: {dealer.disputes}</p>
                    </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/coordinator/dealers/${dealer.dealerId}`}>View Details</Link>
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="destructive" size="sm">Revoke</Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This will revoke the dealer's license. This action cannot be undone and will be recorded on-chain.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction>Confirm</AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  );
}
