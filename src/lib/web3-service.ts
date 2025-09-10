'use server';
// This file contains all the logic for interacting with the smart contract.
// It uses the viem library for blockchain interactions.

import { createPublicClient, createWalletClient, http, Hex, hexToBytes, stringToHex } from 'viem';
import { privateKeyToAccount } from 'viem/accounts';
import { sepolia } from 'viem/chains';
import { contractAbi, contractAddress } from './contract';

const getClient = (account?: any) => {
    return createPublicClient({
        chain: sepolia,
        transport: http(process.env.NEXT_PUBLIC_SEPOLIA_RPC_URL),
    });
}

const getWallet = () => {
    if (!process.env.UPLOADER_PRIVATE_KEY) {
        throw new Error("UPLOADER_PRIVATE_KEY is not set in the environment variables.");
    }
    const account = privateKeyToAccount(process.env.UPLOADER_PRIVATE_KEY as Hex);
    return createWalletClient({
        account,
        chain: sepolia,
        transport: http(process.env.NEXT_PUBLIC_SEPOLIA_RPC_URL),
    });
}

async function performWriteTransaction(functionName: string, args: any[]) {
    const wallet = getWallet();
    const publicClient = getClient();
    
    try {
        const { request } = await publicClient.simulateContract({
            address: contractAddress,
            abi: contractAbi,
            functionName: functionName,
            args: args,
            account: wallet.account,
        });
        
        const hash = await wallet.writeContract(request);
        return hash;
    } catch (err: any) {
        console.error("Contract write error:", err);
        // This will propagate a more readable error to the UI
        throw new Error(err.shortMessage || "An error occurred with the blockchain transaction.");
    }
}

export async function anchorReceipt(receiptId: string, metaHash: string, beneficiaryId: string, dealerId: string): Promise<Hex> {
    console.log("Anchoring receipt on-chain:", { receiptId, metaHash, beneficiaryId, dealerId });
    // The metaHash from mock is already a hex string, but if it's not, it needs conversion.
    const hashBytes = metaHash.startsWith('0x') ? (metaHash as Hex) : stringToHex(metaHash, { size: 32 });
    return performWriteTransaction('anchorReceipt', [receiptId, hashBytes, beneficiaryId, dealerId]);
}

export async function confirmReceipt(receiptId: string): Promise<Hex> {
    console.log("Confirming receipt on-chain:", { receiptId });
    return performWriteTransaction('confirmReceipt', [receiptId]);
}

export async function flagReceipt(receiptId: string): Promise<Hex> {
    console.log("Flagging receipt on-chain:", { receiptId });
    return performWriteTransaction('flagReceipt', [receiptId]);
}

export async function resolveDispute(receiptId: string, isValid: boolean): Promise<Hex> {
    console.log("Resolving dispute on-chain:", { receiptId, isValid });
    return performWriteTransaction('resolveDispute', [receiptId, isValid]);
}
