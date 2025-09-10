'use server';
import * as mockApi from './mockApi';
import * as web3Service from './web3-service';
import * as pinataService from './pinata-service';
import type {
  Receipt,
  Dealer,
  UploadReceiptResponse,
  FlagReceiptResponse,
  ConfirmReceiptResponse,
  GpsData,
} from './types';
import { keccak256, stringToBytes } from 'viem';


const useMock = process.env.NEXT_PUBLIC_MOCK_MODE === 'true';

// In a real app, this would be a secure backend endpoint.
// For this project, we are calling the web3 service directly from the server action.
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

// --- API Functions ---

export async function uploadAndAnchorReceipt(
  formData: FormData,
  updateProgress: (message: string) => void,
  updateCID: (cid: string) => void
): Promise<UploadReceiptResponse> {
    if (useMock) {
        // The mock API now simulates the full upload and anchor flow
        return mockApi.uploadAndAnchorReceipt(formData);
    }
    
    console.log("Starting real upload and anchor process...");

    const photo = formData.get('photo') as File;
    const beneficiaryId = formData.get('beneficiaryId') as string;
    const dealerId = formData.get('dealerId') as string;
    const notes = formData.get('notes') as string;
    const gpsString = formData.get('gps') as string;
    const gps = JSON.parse(gpsString) as GpsData;
    const receiptId = `R-${Date.now()}`;
    
    // 1. Upload photo to IPFS
    updateProgress('Uploading photo to IPFS...');
    const photoCID = await pinataService.uploadFileToIPFS(photo);
    const photoUrl = `${process.env.NEXT_PUBLIC_PINATA_GATEWAY}${photoCID}`;
    console.log(`Photo uploaded to IPFS with CID: ${photoCID}`);

    // 2. Create metadata JSON
    const metadata = {
        receiptId,
        beneficiaryId,
        dealerId,
        notes,
        gps,
        photoUrl,
        photoCID,
        timestamp: new Date().toISOString(),
    };

    // 3. Upload metadata JSON to IPFS
    updateProgress('Uploading metadata to IPFS...');
    const metaCID = await pinataService.uploadJSONToIPFS(metadata, `${receiptId}-metadata.json`);
    console.log(`Metadata uploaded to IPFS with CID: ${metaCID}`);
    updateCID(metaCID);

    // 4. Calculate metaHash (keccak256 of the metadata CID)
    const metaHash = keccak256(stringToBytes(metaCID));
    console.log(`Calculated metaHash: ${metaHash}`);
    
    // 5. Anchor on blockchain
    updateProgress('Anchoring receipt on blockchain...');
    console.log("Anchoring receipt on-chain...");
    const txHash = await web3Service.anchorReceipt(receiptId, metaHash, beneficiaryId, dealerId);
    const explorerUrl = `https://sepolia.etherscan.io/tx/${txHash}`;
    console.log(`Receipt anchored with tx: ${txHash}`);

    // After anchoring, we add the record to our in-memory mock DB so it appears in lists for the demo.
    // In a real app, this would be saved to a proper backend database.
    mockApi.addReceiptToMockDb({
        receiptId,
        metaCID,
        metaHash,
        status: 'ANCHORED',
        dealerId,
        dealerName: mockApi.getDealerName(dealerId),
        beneficiaryId,
        timestamp: metadata.timestamp,
        gps,
        photoUrl,
        notes,
        txHash,
        explorerUrl
    });
    
    return {
        receiptId,
        metaCID,
        txHash,
        explorerUrl,
    };
}


export async function getReceipts(userId: string): Promise<Receipt[]> {
  // All data now comes from the mock DB, which is updated by real transactions.
  return mockApi.getReceipts(userId);
}

export async function getReceiptById(receiptId: string): Promise<Receipt | undefined> {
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
  
  // In a real implementation, the evidence photo would also be uploaded to IPFS.
  // For the demo, we are just updating the on-chain status.
  const txHash = await web3Service.flagReceipt(receiptId);
  mockApi.updateReceiptStatus(receiptId, 'FLAGGED', reason, evidencePhoto);

  return { success: true, flagId: `flag-${receiptId}`, txHash };
}

export async function confirmReceipt(
  receiptId: string,
  beneficiaryId: string
): Promise<ConfirmReceiptResponse> {
  if (useMock) {
    return mockApi.confirmReceipt(receiptId, beneficiaryId);
  }
  
  const txHash = await web3Service.confirmReceipt(receiptId);
  mockApi.updateReceiptStatus(receiptId, 'CONFIRMED');
  
  return { success: true, txHash };
}

export async function resolveDispute(receiptId: string, resolution: 'VALID' | 'INVALID'): Promise<{success: boolean}> {
    if (useMock) {
        return mockApi.resolveDispute(receiptId, resolution);
    }
    
    await web3Service.resolveDispute(receiptId, resolution === 'VALID');
    mockApi.updateReceiptStatus(receiptId, resolution === 'VALID' ? 'CONFIRMED' : 'INVALID');

    return { success: true };
}

export async function getDealers(): Promise<Dealer[]> {
  return mockApi.getDealers();
}
