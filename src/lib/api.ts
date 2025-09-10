'use server';
import * as mockApi from './mockApi';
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

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

// Type guard to ensure we have a file, not just a string
function isFile(data: any): data is File {
    return data instanceof File;
}

// --- API Functions ---

export async function uploadReceipt(
  formData: FormData
): Promise<UploadReceiptResponse> {
  if (useMock) {
    return mockApi.uploadReceipt(formData);
  }

  const response = await fetch(`${API_BASE_URL}/api/uploadReceipt`, {
    method: 'POST',
    body: formData,
  });
  if (!response.ok) {
    throw new Error('Failed to upload receipt');
  }
  return response.json();
}

export async function anchor(metaHash: string): Promise<AnchorResponse> {
  if (useMock) {
    return mockApi.anchor(metaHash);
  }

  const response = await fetch(`${API_BASE_URL}/api/anchor`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ metaHash }),
  });
  if (!response.ok) {
    throw new Error('Failed to anchor data');
  }
  return response.json();
}

export async function getReceipts(userId: string): Promise<Receipt[]> {
  if (useMock) {
    return mockApi.getReceipts(userId);
  }

  const response = await fetch(`${API_BASE_URL}/api/receipts?userId=${userId}`);
  if (!response.ok) {
    throw new Error('Failed to fetch receipts');
  }
  return response.json();
}

export async function getReceiptById(receiptId: string): Promise<Receipt | undefined> {
    if (useMock) {
        return mockApi.getReceiptById(receiptId);
    }
    const response = await fetch(`${API_BASE_URL}/api/receipt/${receiptId}`);
    if (!response.ok) {
        if(response.status === 404) return undefined;
        throw new Error('Failed to fetch receipt');
    }
    return response.json();
}

export async function flagReceipt(
  receiptId: string,
  reason: string,
  evidencePhoto?: File
): Promise<FlagReceiptResponse> {
  if (useMock) {
    return mockApi.flagReceipt(receiptId, reason, evidencePhoto);
  }
  const formData = new FormData();
  formData.append('receiptId', receiptId);
  formData.append('reason', reason);
  if (evidencePhoto && isFile(evidencePhoto)) {
    formData.append('evidencePhoto', evidencePhoto);
  }
  
  const response = await fetch(`${API_BASE_URL}/api/flagReceipt`, {
      method: 'POST',
      body: formData,
  });
  if (!response.ok) {
      throw new Error('Failed to flag receipt');
  }
  return response.json();
}

export async function confirmReceipt(
  receiptId: string,
  beneficiaryId: string
): Promise<ConfirmReceiptResponse> {
  if (useMock) {
    return mockApi.confirmReceipt(receiptId, beneficiaryId);
  }
  
  const response = await fetch(`${API_BASE_URL}/api/confirmReceipt`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ receiptId, beneficiaryId }),
  });

  if (!response.ok) {
      throw new Error('Failed to confirm receipt');
  }
  return response.json();
}

export async function resolveDispute(receiptId: string, resolution: 'VALID' | 'INVALID'): Promise<{success: boolean}> {
    if (useMock) {
        return mockApi.resolveDispute(receiptId, resolution);
    }
    
    const response = await fetch(`${API_BASE_URL}/api/resolveDispute`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ receiptId, resolution }),
    });

    if (!response.ok) {
        throw new Error('Failed to resolve dispute');
    }
    return response.json();
}


export async function getDealers(): Promise<Dealer[]> {
  if (useMock) {
    return mockApi.getDealers();
  }

  const response = await fetch(`${API_BASE_URL}/api/dealers`);
   if (!response.ok) {
    throw new Error('Failed to fetch dealers');
  }
  return response.json();
}
