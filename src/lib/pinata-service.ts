'use server';

import { Readable } from 'stream';
import pinataSDK from '@pinata/sdk';
import FormData from 'form-data';

const pinata = new pinataSDK({
    pinataApiKey: process.env.PINATA_API_KEY,
    pinataSecretApiKey: process.env.PINATA_API_SECRET,
});


export async function uploadFileToIPFS(file: File): Promise<string> {
    const stream = Readable.from(Buffer.from(await file.arrayBuffer()));
    
    const response = await pinata.pinFileToIPFS(stream, {
        pinataMetadata: { name: file.name },
    });

    return response.IpfsHash;
}


export async function uploadJSONToIPFS(json: object, name: string): Promise<string> {
    const response = await pinata.pinJSONToIPFS(json, {
        pinataMetadata: { name },
    });
    return response.IpfsHash;
}
