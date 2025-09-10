import dynamic from 'next/dynamic';
import { getReceipts, getDealers } from '@/lib/api';
import KPIcards from '@/components/coordinator/kpi-cards';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

const MapView = dynamic(() => import('@/components/map-view'), {
  ssr: false,
  loading: () => <Skeleton className="h-[500px] w-full" />,
});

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
      popupContent: `Receipt: ${receipt.receiptId}<br/>Status: ${receipt.status}`
  }));

  return (
    <div className="flex flex-col h-full">
      <div className="p-4">
        <KPIcards data={kpiData} />
      </div>
      <div className="flex-grow">
          <Suspense fallback={<Skeleton className="h-full w-full" />}>
            <MapView pins={pins} />
          </Suspense>
      </div>
    </div>
  );
}
