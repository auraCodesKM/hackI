import { getReceipts } from '@/lib/api';
import type { Receipt } from '@/lib/types';
import ReceiptCard from '@/components/receipt-card';
import { MOCK_USERS } from '@/lib/mock-users';

// In a real app, you'd get the user ID from the session.
// For the mock, we'll hardcode the beneficiary's user ID.
const BENEFICIARY_ID = MOCK_USERS.find(u => u.role === 'beneficiary')?.id || 'benef-01';

export default async function BeneficiaryHomePage() {
  // We're using a fake user ID that maps to the beneficiary's receipts in the mock API
  const receipts: Receipt[] = await getReceipts(BENEFICIARY_ID);

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-2xl font-bold font-headline">My Receipts</h2>
      {receipts.length > 0 ? (
        <div className="space-y-4">
          {receipts.map((receipt) => (
            <ReceiptCard key={receipt.receiptId} receipt={receipt} userRole="beneficiary" />
          ))}
        </div>
      ) : (
        <p className="text-muted-foreground text-center py-8">No receipts found.</p>
      )}
    </div>
  );
}
