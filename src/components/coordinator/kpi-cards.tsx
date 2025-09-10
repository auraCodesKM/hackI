import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Truck, AlertTriangle, Star, CheckCircle } from 'lucide-react';

interface KPIcardsProps {
  data: {
    totalDeliveries: number;
    deliveriesToday: number;
    flaggedReceipts: number;
    avgDealerScore: number;
  };
}

const KPICard = ({ title, value, icon: Icon }: { title: string; value: string | number; icon: React.ElementType }) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">{title}</CardTitle>
      <Icon className="h-4 w-4 text-muted-foreground" />
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
    </CardContent>
  </Card>
);

export default function KPIcards({ data }: KPIcardsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-4">
      <KPICard title="Deliveries Today" value={data.deliveriesToday} icon={Truck} />
      <KPICard title="Total Deliveries" value={data.totalDeliveries} icon={CheckCircle} />
      <KPICard title="Flagged Receipts" value={data.flaggedReceipts} icon={AlertTriangle} />
      <KPICard title="Avg. Dealer Score" value={data.avgDealerScore.toFixed(1)} icon={Star} />
    </div>
  );
}
