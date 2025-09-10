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
    .describe('The corrected or confirmed beneficiary ID.'),
  correctedGpsData: z
    .object({
      latitude: z.number(),
      longitude: z.number(),
      accuracy: z.number(),
    })
    .describe('The corrected or confirmed GPS data.'),
  extractedInformation: z.string().describe('Any other information extracted from the receipt by AI.'),
  confidenceScore: z.number().describe('A confidence score for the AI enhancements.'),
});
export type EnhanceUploadWithAIOutput = z.infer<typeof EnhanceUploadWithAIOutputSchema>;

export async function enhanceUploadWithAI(input: EnhanceUploadWithAIInput): Promise<EnhanceUploadWithAIOutput> {
  return enhanceUploadWithAIFlow(input);
}

const enhanceUploadPrompt = ai.definePrompt({
  name: 'enhanceUploadPrompt',
  input: {schema: EnhanceUploadWithAIInputSchema},
  output: {schema: EnhanceUploadWithAIOutputSchema},
  prompt: `You are an AI assistant designed to enhance receipt uploads by correcting or completing missing metadata.

You will receive a photo of a receipt, along with any available QR code data, GPS data, OCR text, beneficiary ID, and dealer ID.

Your task is to:
1. **Correct or complete the beneficiary ID:** If the provided beneficiary ID is missing or seems incorrect based on the receipt photo or other data, correct it.
2. **Correct or complete the GPS data:** If the provided GPS data is missing or inaccurate, use the receipt photo or other data to find the correct GPS coordinates.
3. **Extract additional information:** Extract any other useful information from the receipt, such as the date, time, items purchased, and total amount.

Here is the available data:

Photo: {{media url=photoDataUri}}
QR Code Data: {{{qrCodeData}}}
GPS Data: {{{gpsData}}}
OCR Text: {{{ocrText}}}
Beneficiary ID: {{{beneficiaryId}}}
Dealer ID: {{{dealerId}}}

Ensure that the corrected GPS data includes latitude, longitude and accuracy.

Output the corrected beneficiary ID, the corrected GPS data, any additional extracted information, and a confidence score for your enhancements.`, // Correct Handlebars syntax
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
