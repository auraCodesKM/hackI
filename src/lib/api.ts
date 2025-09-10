'use server';
import * as mockApi from './mockApi';
import * as web3Service from './web3-service';
import type {
  Receipt,
  Dealer,
  UploadReceiptResponse,
  AnchorResponse,
  FlagReceiptResponse,
  ConfirmReceiptResponse,
  GpsData,
} from './types';

const useMock = process.env.NEXT_PUBLIC_MOCK_MODE === 'true';

// In a real app, this would be a secure backend endpoint.
// For this project, we are calling the web3 service directly from the server action.
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

// Type guard to ensure we have a file, not just a string
function isFile(data: any): data is File {
    return data instanceof File;
}

// --- API Functions ---

export async function uploadReceipt(
  formData: FormData
): Promise<UploadReceiptResponse> {
  // Upload is always mocked for now as it involves file handling and IPFS which is out of scope.
  // The flow continues to the real 'anchor' function.
  return mockApi.uploadReceipt(formData);
}

export async function anchor(receiptId: string, metaHash: string, beneficiaryId: string, dealerId: string): Promise<AnchorResponse> {
  if (useMock) {
    return mockApi.anchor(metaHash);
  }

  // In a real app, this would be a call to a secure backend which manages the wallet.
  const txHash = await web3Service.anchorReceipt(receiptId, metaHash, beneficiaryId, dealerId);
  const explorerUrl = `https://sepolia.etherscan.io/tx/${txHash}`;
  
  // We need to update our own database after anchoring. We'll use the mock for that for now.
  mockApi.updateReceiptStatus(metaHash, 'ANCHORED', txHash, explorerUrl);

  return {
    txHash,
    explorerUrl,
  };
}

export async function getReceipts(userId: string): Promise<Receipt[]> {
  if (useMock) {
    return mockApi.getReceipts(userId);
  }
  // In a real app, this would fetch from a database that is synced with the blockchain.
  // For now, we return mock data that has been updated by other functions.
  return mockApi.getReceipts(userId);
}

export async function getReceiptById(receiptId: string): Promise<Receipt | undefined> {
    if (useMock) {
        return mockApi.getReceiptById(receiptId);
    }
    // See getReceipts comment
    return mockApi.getReceiptById(receiptId);
}

export async function flagReceipt(
  receiptId: string,
  reason: string,
  evidencePhoto?: File
): Promise<FlagReceiptResponse> {
  if (useMock) {
    return mockApi.flagReceipt(receiptId, reason, evidencePhoto);
  }
  
  await web3Service.flagReceipt(receiptId);
  // Update mock DB
  mockApi.flagReceipt(receiptId, reason, evidencePhoto);

  return { success: true, flagId: `flag-${receiptId}` };
}

export async function confirmReceipt(
  receiptId: string,
  beneficiaryId: string
): Promise<ConfirmReceiptResponse> {
  if (useMock) {
    return mockApi.confirmReceipt(receiptId, beneficiaryId);
  }
  
  await web3Service.confirmReceipt(receiptId);
  // Update mock DB
  mockApi.confirmReceipt(receiptId, beneficiaryId);
  
  return { success: true };
}

export async function resolveDispute(receiptId: string, resolution: 'VALID' | 'INVALID'): Promise<{success: boolean}> {
    if (useMock) {
        return mockApi.resolveDispute(receiptId, resolution);
    }
    
    await web3Service.resolveDispute(receiptId, resolution === 'VALID');
    // Update mock DB
    mockApi.resolveDispute(receiptId, resolution);

    return { success: true };
}


export async function getDealers(): Promise<Dealer[]> {
  if (useMock) {
    return mockApi.getDealers();
  }
  // This would fetch from a database.
  return mockApi.getDealers();
}
