export type Role = 'coordinator' | 'partner' | 'beneficiary';

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
}

export type ReceiptStatus = 'PENDING' | 'ANCHORED' | 'FLAGGED' | 'CONFIRMED' | 'INVALID';

export interface GpsData {
  latitude: number;
  longitude: number;
  accuracy?: number;
}

export interface Receipt {
  receiptId: string;
  metaCID: string;
  metaHash: string;
  status: ReceiptStatus;
  dealerId: string;
  dealerName: string;
  beneficiaryId: string;
  timestamp: string;
  gps: GpsData;
  photoUrl: string;
  txHash?: string;
  explorerUrl?: string;
  notes?: string;
  flagReason?: string;
  evidencePhotoUrl?: string;
}

export interface Dealer {
  dealerId: string;
  name: string;
  score: number;
  totalDeliveries: number;
  disputes: number;
  location: GpsData;
}

// API Response Types
export interface UploadReceiptResponse {
  receiptId: string;
  metaCID: string;
  txHash: string;
  explorerUrl: string;
}

export interface AnchorResponse {
  txHash: string;
  explorerUrl: string;
}

export interface FlagReceiptResponse {
  success: boolean;
  flagId: string;
}

export interface ConfirmReceiptResponse {
  success: boolean;
}
