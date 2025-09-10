import { MOCK_RECEIPTS, MOCK_DEALERS } from './mock-data';
import type {
  Receipt,
  Dealer,
  UploadReceiptResponse,
  AnchorResponse,
  FlagReceiptResponse,
  ConfirmReceiptResponse,
  GpsData,
} from './types';
import { sleep } from './utils';
import crypto from 'crypto';

let receipts: Receipt[] = [...MOCK_RECEIPTS];
const dealers: Dealer[] = [...MOCK_DEALERS];

function generateRandomHash(prefix = '0x', length = 64) {
    return prefix + crypto.randomBytes(length / 2).toString('hex');
}

export async function uploadReceipt(formData: FormData): Promise<UploadReceiptResponse> {
  console.log('Mock API: uploadReceipt called');
  await sleep(1500); // Simulate upload delay

  const beneficiaryId = formData.get('beneficiaryId') as string;
  const dealerId = formData.get('dealerId') as string;
  const notes = formData.get('notes') as string;
  const gps = JSON.parse(formData.get('gps') as string) as GpsData;
  const photo = formData.get('photo') as File;

  const newReceipt: Receipt = {
    receiptId: `R-${String(receipts.length + 1).padStart(3, '0')}`,
    metaCID: `bafy_mock_${generateRandomHash('', 10)}`,
    metaHash: generateRandomHash(),
    status: 'PENDING',
    dealerId,
    dealerName: dealers.find(d => d.dealerId === dealerId)?.name || "Unknown Dealer",
    beneficiaryId,
    timestamp: new Date().toISOString(),
    gps,
    photoUrl: URL.createObjectURL(photo), // Create a temporary URL for the image
    notes,
  };

  receipts.unshift(newReceipt);
  
  // Auto-trigger anchoring after a delay
  setTimeout(() => anchor(newReceipt.metaHash), 1000);

  return {
    metaCID: newReceipt.metaCID,
    metaHash: newReceipt.metaHash,
    receiptId: newReceipt.receiptId,
    pending: true,
  };
}

export async function anchor(metaHash: string): Promise<AnchorResponse> {
  console.log(`Mock API: anchor called for ${metaHash}`);
  await sleep(5000); // Simulate anchoring delay

  const receipt = receipts.find((r) => r.metaHash === metaHash && r.status === 'PENDING');

  if (receipt) {
    receipt.status = 'ANCHORED';
    receipt.txHash = generateRandomHash();
    receipt.explorerUrl = `https://mock.explorer.io/tx/${receipt.txHash}`;
    console.log(`Mock API: Receipt ${receipt.receiptId} anchored.`);
  }

  return {
    txHash: receipt?.txHash ?? generateRandomHash(),
    explorerUrl: receipt?.explorerUrl ?? '#',
  };
}

export async function getReceipts(userId: string): Promise<Receipt[]> {
  console.log(`Mock API: getReceipts for user ${userId}`);
  await sleep(500);
  // In a real app, you'd filter by user. Here, we return different sets based on role.
  if (userId.startsWith('BEN-')) {
    return receipts.filter(r => r.beneficiaryId === userId);
  }
  return receipts;
}


export async function getReceiptById(receiptId: string): Promise<Receipt | undefined> {
    console.log(`Mock API: getReceiptById for ${receiptId}`);
    await sleep(200);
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
    return { success: true, flagId: `flag-${generateRandomHash('', 8)}` };
}

export async function confirmReceipt(receiptId: string, beneficiaryId: string): Promise<ConfirmReceiptResponse> {
    console.log(`Mock API: confirmReceipt for ${receiptId} by ${beneficiaryId}`);
    await sleep(800);
    const receipt = receipts.find(r => r.receiptId === receiptId && r.beneficiaryId === beneficiaryId);
     if(receipt){
        receipt.status = 'CONFIRMED';
    }
    return { success: true };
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
  await sleep(300);
  return dealers;
}
