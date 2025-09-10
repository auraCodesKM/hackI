'use server';
/**
 * @fileOverview This file defines a Genkit flow to enhance receipt uploads with AI. This flow leverages AI to correct or complete missing or inaccurate metadata, such as GPS coordinates and beneficiary ID, extracted from receipt photos.
 *
 * - enhanceUploadWithAI - The main function that implements the flow.
 * - EnhanceUploadWithAIInput - The input type for the enhanceUploadWithAI function.
 * - EnhanceUploadWithAIOutput - The output type for the enhanceUploadWithAI function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnhanceUploadWithAIInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      'A photo of the receipt, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // Ensure correct format
    ),
  qrCodeData: z.string().optional().describe('The QR code data, if available.'),
  gpsData: z
    .object({
      latitude: z.number().optional(),
      longitude: z.number().optional(),
      accuracy: z.number().optional(),
    })
    .optional()
    .describe('GPS data from the device, if available.'),
  ocrText: z.string().optional().describe('Text extracted from OCR, if available'),
  beneficiaryId: z.string().optional().describe('Beneficiary ID, if available.'),
  dealerId: z.string().optional().describe('Dealer ID, if available.'),
});
export type EnhanceUploadWithAIInput = z.infer<typeof EnhanceUploadWithAIInputSchema>;

const EnhanceUploadWithAIOutputSchema = z.object({
  correctedBeneficiaryId: z
    .string()
    .describe('The corrected or confirmed beneficiary ID based on all available data. Should match the input if it is correct.'),
  correctedGpsData: z
    .object({
      latitude: z.number(),
      longitude: z.number(),
    })
    .describe('The corrected or confirmed GPS data, estimated from the visual context of the receipt photo if device GPS is unavailable or inaccurate.'),
  extractedInformation: z.string().describe('A summary of key information extracted from the receipt, such as items, quantities, and date. Example: "5kg Wheat, 2kg Sugar, Date: 10/09/2025".'),
  confidenceScore: z.number().min(0).max(100).describe('A confidence score (0-100) for the accuracy of all AI-driven corrections and extractions.'),
});
export type EnhanceUploadWithAIOutput = z.infer<typeof EnhanceUploadWithAIOutputSchema>;

export async function enhanceUploadWithAI(input: EnhanceUploadWithAIInput): Promise<EnhanceUploadWithAIOutput> {
  return enhanceUploadWithAIFlow(input);
}

const enhanceUploadPrompt = ai.definePrompt({
  name: 'enhanceUploadPrompt',
  input: {schema: EnhanceUploadWithAIInputSchema},
  output: {schema: EnhanceUploadWithAIOutputSchema},
  prompt: `You are an AI assistant for RationChain, a food distribution tracking system. Your task is to analyze receipt data to ensure its accuracy and completeness.

You will receive an image of a receipt and available metadata. Your goal is to:
1.  **Verify and Correct Beneficiary ID:** Cross-reference the provided beneficiary ID with any information visible on the receipt (like a printed ID or name). If it's missing or incorrect, provide the correct one. If it seems correct, return the original ID.
2.  **Verify and Correct GPS Data:** Analyze the visual cues in the receipt photo (e.g., store name, address, landmarks) to estimate the location. If the device's GPS data seems wildly inaccurate or is missing, provide a corrected latitude and longitude. If the provided GPS seems plausible, return the original coordinates.
3.  **Extract Key Information:** Parse the receipt image to extract a concise summary of the items distributed (e.g., "10kg Wheat, 5kg Rice, 1L Oil"), and the date of the transaction.
4.  **Provide a Confidence Score:** Based on the quality of the image and the clarity of the information, provide a confidence score from 0 to 100 on how certain you are about the corrections and extractions.

**Input Data:**
- Photo: {{media url=photoDataUri}}
- Beneficiary ID from QR Scan: {{{beneficiaryId}}}
- Dealer ID: {{{dealerId}}}
- Device GPS Data: {{{gpsData}}}

Produce a JSON object with the corrected data, the extracted summary, and your confidence score.`,
});

const enhanceUploadWithAIFlow = ai.defineFlow(
  {
    name: 'enhanceUploadWithAIFlow',
    inputSchema: EnhanceUploadWithAIInputSchema,
    outputSchema: EnhanceUploadWithAIOutputSchema,
  },
  async input => {
    const {output} = await enhanceUploadPrompt(input);
    return output!;
  }
);
