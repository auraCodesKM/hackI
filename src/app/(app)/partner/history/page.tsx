import { getReceipts } from '@/lib/api';
import type { Receipt } from '@/lib/types';
import ReceiptCard from '@/components/receipt-card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MOCK_USERS } from '@/lib/mock-users';

const PartnerReceiptList = ({ receipts }: { receipts: Receipt[] }) => (
    <div className="space-y-4">
        {receipts.length > 0 ? receipts.map(r => <ReceiptCard key={r.receiptId} receipt={r} userRole="partner" />)
        : <p className="text-center text-muted-foreground pt-8">No receipts in this category.</p>}
    </div>
)

// In a real app, you'd get the user ID from the session.
const PARTNER_ID = MOCK_USERS.find(u => u.role === 'partner')?.id || 'partner-01';

export default async function PartnerHistoryPage() {
  const receipts = await getReceipts(PARTNER_ID);
  
  const pending = receipts.filter(r => r.status === 'PENDING');
  const anchored = receipts.filter(r => r.status === 'ANCHORED' || r.status === 'CONFIRMED');
  const flagged = receipts.filter(r => r.status === 'FLAGGED' || r.status === 'INVALID');

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold font-headline mb-4">Delivery History</h2>
      <Tabs defaultValue="all">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">All ({receipts.length})</TabsTrigger>
          <TabsTrigger value="pending">Pending ({pending.length})</TabsTrigger>
          <TabsTrigger value="anchored">Completed ({anchored.length})</TabsTrigger>
          <TabsTrigger value="flagged">Issues ({flagged.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="pt-4">
            <PartnerReceiptList receipts={receipts} />
        </TabsContent>
        <TabsContent value="pending" className="pt-4">
            <PartnerReceiptList receipts={pending} />
        </TabsContent>
        <TabsContent value="anchored" className="pt-4">
            <PartnerReceiptList receipts={anchored} />
        </TabsContent>
        <TabsContent value="flagged" className="pt-4">
            <PartnerReceiptList receipts={flagged} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
