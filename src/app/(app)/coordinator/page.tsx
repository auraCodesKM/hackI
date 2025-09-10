import { getReceipts, getDealers } from '@/lib/api';
import KPIcards from '@/components/coordinator/kpi-cards';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import CoordinatorMap from './_components/coordinator-map';
import { format } from 'date-fns';

export default async function CoordinatorDashboard() {
  const receipts = await getReceipts('coordinator-user-id'); // User ID for coordinator
  const dealers = await getDealers();

  const kpiData = {
    totalDeliveries: receipts.length,
    deliveriesToday: receipts.filter(r => new Date(r.timestamp) > new Date(Date.now() - 24 * 60 * 60 * 1000)).length,
    flaggedReceipts: receipts.filter(r => r.status === 'FLAGGED').length,
    avgDealerScore: dealers.reduce((acc, d) => acc + d.score, 0) / (dealers.length || 1),
  };
  
  const pins = receipts.map(receipt => ({
      id: receipt.receiptId,
      position: [receipt.gps.latitude, receipt.gps.longitude] as [number, number],
      status: receipt.status,
      popupContent: `
        <div class="space-y-1">
          <p><strong>Dealer:</strong> ${receipt.dealerName}</p>
          <p><strong>Status:</strong> <span class="font-semibold">${receipt.status}</span></p>
          <p><strong>Beneficiary:</strong> ${receipt.beneficiaryId}</p>
          <p><strong>Time:</strong> ${format(new Date(receipt.timestamp), 'p')}</p>
          <a href="/beneficiary/receipt/${receipt.receiptId}" class="text-primary hover:underline">View Details</a>
        </div>
      `
  }));

  return (
    <div className="flex flex-col h-full">
      <div className="p-4">
        <KPIcards data={kpiData} />
      </div>
      <div className="flex-grow">
          <Suspense fallback={<Skeleton className="h-full w-full" />}>
            <CoordinatorMap pins={pins} />
          </Suspense>
      </div>
    </div>
  );
}
