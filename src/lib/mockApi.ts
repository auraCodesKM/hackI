import { MOCK_RECEIPTS, MOCK_DEALERS } from './mock-data';
import type {
  Receipt,
  Dealer,
  UploadReceiptResponse,
  FlagReceiptResponse,
  ConfirmReceiptResponse,
  GpsData,
  ReceiptStatus,
} from './types';
import { sleep } from './utils';
import crypto from 'crypto';

let receipts: Receipt[] = [...MOCK_RECEIPTS];
const dealers: Dealer[] = [...MOCK_DEALERS];

function generateRandomHash(prefix = '0x', length = 64) {
    return prefix + crypto.randomBytes(length / 2).toString('hex');
}

export const getDealerName = (dealerId: string) => dealers.find(d => d.dealerId === dealerId)?.name || 'Unknown Dealer';

export const addReceiptToMockDb = (receipt: Receipt) => {
    receipts.unshift(receipt);
}

export async function uploadAndAnchorReceipt(formData: FormData): Promise<UploadReceiptResponse> {
  console.log('Mock API: uploadAndAnchorReceipt called');
  await sleep(1500); // Simulate upload and anchor delay

  const beneficiaryId = formData.get('beneficiaryId') as string;
  const dealerId = formData.get('dealerId') as string;
  const notes = formData.get('notes') as string;
  const gps = JSON.parse(formData.get('gps') as string) as GpsData;
  const photo = formData.get('photo') as File;
  const receiptId = `R-mock-${Date.now()}`;
  const metaCID = `bafy_mock_${generateRandomHash('', 20)}`;
  const metaHash = `0x_mock_${generateRandomHash('', 62)}`;
  const txHash = generateRandomHash();

  const newReceipt: Receipt = {
    receiptId,
    metaCID,
    metaHash,
    status: 'ANCHORED',
    dealerId,
    dealerName: getDealerName(dealerId),
    beneficiaryId,
    timestamp: new Date().toISOString(),
    gps,
    photoUrl: URL.createObjectURL(photo), // Create a temporary URL for the image
    notes,
    txHash,
    explorerUrl: `https://mock.explorer.io/tx/${txHash}`,
  };

  receipts.unshift(newReceipt);
  
  return {
    receiptId,
    metaCID,
    txHash,
    explorerUrl: newReceipt.explorerUrl,
  };
}

export async function updateReceiptStatus(receiptId: string, status: ReceiptStatus, reason?: string, evidencePhoto?: File) {
    const receipt = receipts.find((r) => r.receiptId === receiptId);
    if (receipt) {
        receipt.status = status;
        if(status === 'FLAGGED') {
            receipt.flagReason = reason || "Issue reported by user.";
            if(evidencePhoto) {
                receipt.evidencePhotoUrl = URL.createObjectURL(evidencePhoto);
            }
        }
    }
}

export async function getReceipts(userId: string): Promise<Receipt[]> {
  console.log(`Mock API: getReceipts for user ${userId}`);
  // In a real app, you'd filter by user. Here, we return different sets based on role.
  if (userId.startsWith('BEN-')) {
    return receipts.filter(r => r.beneficiaryId === userId).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }
  return receipts.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

export async function getReceiptById(receiptId: string): Promise<Receipt | undefined> {
    console.log(`Mock API: getReceiptById for ${receiptId}`);
    return receipts.find(r => r.receiptId === receiptId);
}


export async function flagReceipt(receiptId: string, reason: string, evidencePhoto?: File): Promise<FlagReceiptResponse> {
    console.log(`Mock API: flagReceipt for ${receiptId}`);
    await sleep(1000);
    const receipt = receipts.find(r => r.receiptId === receiptId);
    if(receipt){
        receipt.status = 'FLAGGED';
        receipt.flagReason = reason;
        if(evidencePhoto) {
            receipt.evidencePhotoUrl = URL.createObjectURL(evidencePhoto);
        }
    }
    const txHash = generateRandomHash();
    return { success: true, flagId: `flag-${generateRandomHash('', 8)}`, txHash };
}

export async function confirmReceipt(receiptId: string, beneficiaryId: string): Promise<ConfirmReceiptResponse> {
    console.log(`Mock API: confirmReceipt for ${receiptId} by ${beneficiaryId}`);
    await sleep(800);
    const receipt = receipts.find(r => r.receiptId === receiptId && r.beneficiaryId === beneficiaryId);
     if(receipt){
        receipt.status = 'CONFIRMED';
    }
    const txHash = generateRandomHash();
    return { success: true, txHash };
}

export async function resolveDispute(receiptId: string, resolution: 'VALID' | 'INVALID'): Promise<{success: boolean}> {
    console.log(`Mock API: resolveDispute for ${receiptId} to ${resolution}`);
    await sleep(1200);
    const receipt = receipts.find(r => r.receiptId === receiptId);
    if(receipt && receipt.status === 'FLAGGED'){
        receipt.status = resolution === 'VALID' ? 'CONFIRMED' : 'INVALID';
    }
    return { success: true };
}


export async function getDealers(): Promise<Dealer[]> {
  console.log('Mock API: getDealers');
  return dealers;
}
