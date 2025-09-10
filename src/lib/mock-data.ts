import type { Dealer, Receipt, GpsData } from './types';

const delhiCoords: GpsData = { latitude: 28.6139, longitude: 77.2090 };
const mumbaiCoords: GpsData = { latitude: 19.0760, longitude: 72.8777 };

export const MOCK_DEALERS: Dealer[] = [
  {
    dealerId: 'D-001',
    name: 'Anaj Bhandar Delhi',
    score: 92,
    totalDeliveries: 156,
    disputes: 5,
    location: delhiCoords,
  },
  {
    dealerId: 'D-002',
    name: 'Mumbai Rations',
    score: 85,
    totalDeliveries: 210,
    disputes: 12,
    location: mumbaiCoords,
  },
];

export const MOCK_RECEIPTS: Receipt[] = [
  {
    receiptId: 'R-001',
    metaCID: 'bafybeigdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzdi',
    metaHash: '0xfakehash1a9f7a9a7f9a7f9a7f9a7f9a7f9a7f9a7f9a7f9a7f9a7f9a7f9a7f9a7f',
    status: 'ANCHORED',
    dealerId: 'D-001',
    dealerName: 'Anaj Bhandar Delhi',
    beneficiaryId: 'BEN-001',
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    gps: delhiCoords,
    photoUrl: 'https://picsum.photos/seed/1/600/800',
    txHash: '0xfake0x1b9d2fd3a24ac02e1c3a6f4435a23f2bb6087b3539f73e51d9237c157f97a55b',
    explorerUrl: '#',
    notes: 'Standard monthly ration distribution.',
  },
  {
    receiptId: 'R-002',
    metaCID: 'bafybeicgmdpvw44g2tn42t3tyzjnlg5v7xauxk2b56dn44qdgunvourf5i',
    metaHash: '0xfakehash2b9f7b9b7f9b7f9b7f9b7f9b7f9b7f9b7f9b7f9b7f9b7f9b7f9b7f9b7f',
    status: 'ANCHORED',
    dealerId: 'D-002',
    dealerName: 'Mumbai Rations',
    beneficiaryId: 'BEN-002',
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    gps: mumbaiCoords,
    photoUrl: 'https://picsum.photos/seed/2/600/800',
    txHash: '0xfake0x2c9d2fd3a24ac02e1c3a6f4435a23f2bb6087b3539f73e51d9237c157f97a55c',
    explorerUrl: '#',
    notes: 'Provided extra sugar as per new directive.',
  },
  {
    receiptId: 'R-003',
    metaCID: 'bafybeif4tkeyu5wueaahmrhv44g2tn42t3tyzjnlg5v7xauxk2b56dn44q',
    metaHash: '0xfakehash3c9f7c9c7f9c7f9c7f9c7f9c7f9c7f9c7f9c7f9c7f9c7f9c7f9c7f9c7f',
    status: 'FLAGGED',
    dealerId: 'D-001',
    dealerName: 'Anaj Bhandar Delhi',
    beneficiaryId: 'BEN-003',
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    gps: delhiCoords,
    photoUrl: 'https://picsum.photos/seed/3/600/800',
    flagReason: 'Did not receive the full quantity of rice.',
    evidencePhotoUrl: 'https://picsum.photos/seed/4/600/800',
    notes: 'Monthly ration.',
  },
  {
    receiptId: 'R-004',
    metaCID: 'bafybeidmzu2g6g7g2g7g2g7g2g7g2g7g2g7g2g7g2g7g2g7g2g7g2g7g2g7g2g7g2g',
    metaHash: '0xfakehash4d9f7d9d7f9d7f9d7f9d7f9d7f9d7f9d7f9d7f9d7f9d7f9d7f9d7f9d7f',
    status: 'PENDING',
    dealerId: 'D-002',
    dealerName: 'Mumbai Rations',
    beneficiaryId: 'BEN-004',
    timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    gps: mumbaiCoords,
    photoUrl: 'https://picsum.photos/seed/5/600/800',
    notes: 'Urgent distribution.',
  },
];
