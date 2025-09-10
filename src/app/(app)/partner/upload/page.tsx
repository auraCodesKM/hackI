'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { uploadAndAnchorReceipt } from '@/lib/api';
import type { GpsData } from '@/lib/types';
import { ChevronLeft, Loader2, QrCode, Camera, Check, Upload, LocateFixed, FileJson, Hash, Sparkles, Wand2 } from 'lucide-react';
import QRScanner from '@/components/partner/qr-scanner';
import CameraCapture from '@/components/partner/camera-capture';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import Image from 'next/image';
import { MOCK_DEALERS } from '@/lib/mock-data';
import { enhanceUploadWithAI, EnhanceUploadWithAIOutput } from '@/ai/flows/enhance-upload-with-ai';

type Step = 'scan' | 'capture' | 'preview' | 'enhancing' | 'uploading' | 'done';

export default function UploadPage() {
  const [step, setStep] = useState<Step>('scan');
  const [beneficiaryId, setBeneficiaryId] = useState<string | null>(null);
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [gpsData, setGpsData] = useState<GpsData | null>(null);
  const [gpsError, setGpsError] = useState<string | null>(null);
  const [notes, setNotes] = useState('');
  const [uploadProgress, setUploadProgress] = useState({ message: '', metaCID: '', txHash: '' });
  const [aiResult, setAiResult] = useState<EnhanceUploadWithAIOutput | null>(null);


  const router = useRouter();
  const { toast } = useToast();
  
  const dealerId = MOCK_DEALERS[0].dealerId;

  useEffect(() => {
    if (step === 'capture') {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setGpsData({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
          });
          setGpsError(null);
        },
        (error) => {
          console.error("GPS Error:", error);
          setGpsError(error.message);
          setGpsData({ latitude: 28.6139, longitude: 77.2090, accuracy: 50 }); // Fallback for demo
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
      );
    }
  }, [step]);

  const handleQrScanSuccess = (decodedText: string) => {
    try {
      let parsedId = '';
      if (decodedText.startsWith('{') && decodedText.endsWith('}')) {
        const data = JSON.parse(decodedText);
        parsedId = data.beneficiaryId;
      } else {
        parsedId = decodedText;
      }

      if (parsedId) {
        setBeneficiaryId(parsedId);
        toast({ title: 'QR Code Scanned', description: `Beneficiary: ${parsedId}` });
        setStep('capture');
      } else {
        throw new Error('Invalid QR code data');
      }
    } catch (e) {
      console.error(e);
      toast({ title: 'Scan Failed', description: 'Invalid QR code. Please try again.', variant: 'destructive' });
    }
  };
  
  const handlePhotoCapture = (file: File, preview: string) => {
    setPhoto(file);
    setPhotoPreview(preview);
    setStep('preview');
  };

  const runAiEnhancement = async () => {
    if (!photo || !beneficiaryId || !gpsData || !dealerId) {
      toast({ title: 'Missing Information', description: 'Please complete all steps.', variant: 'destructive' });
      return;
    }
    setStep('enhancing');
    try {
        const reader = new FileReader();
        reader.readAsDataURL(photo);
        reader.onloadend = async () => {
            const photoDataUri = reader.result as string;
            const result = await enhanceUploadWithAI({
                photoDataUri: photoDataUri,
                beneficiaryId: beneficiaryId,
                dealerId: dealerId,
                gpsData: gpsData,
            });
            setAiResult(result);
            setStep('preview'); // Return to preview screen with AI results
        }
    } catch(e) {
        console.error("AI enhancement failed", e);
        toast({ title: 'AI Enhancement Failed', description: 'Proceeding with original data.', variant: 'destructive'});
        setStep('preview'); // Continue even if AI fails
    }
  }

  const handleSubmit = async () => {
    if (!photo || !beneficiaryId || !gpsData || !dealerId) {
      toast({ title: 'Missing Information', description: 'Please complete all steps.', variant: 'destructive' });
      return;
    }

    setStep('uploading');
    
    try {
        const finalBeneficiaryId = aiResult?.correctedBeneficiaryId || beneficiaryId;
        const finalGpsData = {
            latitude: aiResult?.correctedGpsData.latitude || gpsData.latitude,
            longitude: aiResult?.correctedGpsData.longitude || gpsData.longitude,
            accuracy: gpsData.accuracy
        }
        let finalNotes = notes;
        if (aiResult?.extractedInformation) {
            finalNotes = notes 
                ? `${notes}\n\nAI Notes: ${aiResult.extractedInformation}` 
                : `AI Notes: ${aiResult.extractedInformation}`;
        }
        
        setUploadProgress(prev => ({ ...prev, message: 'Uploading receipt to IPFS...' }));

        const formData = new FormData();
        formData.append('photo', photo);
        formData.append('beneficiaryId', finalBeneficiaryId);
        formData.append('dealerId', dealerId);
        formData.append('notes', finalNotes);
        formData.append('gps', JSON.stringify(finalGpsData));

        const res = await uploadAndAnchorReceipt(
          formData, 
          (message) => setUploadProgress(prev => ({ ...prev, message })),
          (metaCID) => setUploadProgress(prev => ({ ...prev, metaCID }))
        );

        setUploadProgress(prev => ({ 
            ...prev,
            message: 'Transaction Submitted!',
            txHash: res.txHash
        }));
        
        setTimeout(() => {
            setStep('done');
            toast({ title: 'Delivery Recorded!', description: 'The delivery has been successfully anchored on-chain.'});
            setTimeout(() => router.push('/partner/history'), 2000);
        }, 4000);
      
    } catch (error: any) {
      console.error(error);
      const errorMessage = error.shortMessage || 'Could not process the delivery.';
      toast({ title: 'Submission Failed', description: errorMessage, variant: 'destructive' });
      setStep('preview');
    }
  };
  
  const renderStep = () => {
    switch (step) {
      case 'scan':
        return <QRScanner onScanSuccess={handleQrScanSuccess} />;
      case 'capture':
        return <CameraCapture onCapture={handlePhotoCapture} />;
      case 'preview':
        return (
          <div className="p-4 space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Preview & Submit</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {photoPreview && <Image src={photoPreview} alt="Receipt Preview" width={300} height={400} className="rounded-md mx-auto" />}
                <p><strong>Beneficiary:</strong> {beneficiaryId}</p>
                {gpsData && <p className="flex items-center gap-2"><LocateFixed className="h-4 w-4"/> GPS Captured (Accuracy: {gpsData.accuracy?.toFixed(2)}m)</p>}
                {gpsError && <p className="text-destructive">GPS Error: {gpsError}</p>}
                <Textarea placeholder="Add optional notes..." value={notes} onChange={(e) => setNotes(e.target.value)} />
                
                {aiResult && (
                    <Card className="bg-primary/5 border-primary/20">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-lg flex items-center gap-2 text-primary">
                                <Sparkles className="h-5 w-5" /> AI Analysis
                            </CardTitle>
                            <CardDescription>AI has reviewed the data. Confidence: {aiResult.confidenceScore}%</CardDescription>
                        </CardHeader>
                        <CardContent className="text-sm space-y-1">
                            <p><strong>Corrected Beneficiary:</strong> {aiResult.correctedBeneficiaryId}</p>
                            <p><strong>Extracted Info:</strong> {aiResult.extractedInformation}</p>
                        </CardContent>
                    </Card>
                )}

                <div className="flex gap-2">
                    <Button variant="outline" onClick={() => setStep('capture')}>Retake Photo</Button>
                    {!aiResult ? (
                        <Button onClick={runAiEnhancement} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                            <Wand2 className="mr-2 h-4 w-4" /> Enhance with AI
                        </Button>
                    ) : (
                        <Button onClick={handleSubmit} className="w-full">
                            <Upload className="mr-2 h-4 w-4" /> Submit
                        </Button>
                    )}
                </div>
              </CardContent>
            </Card>
          </div>
        );
       case 'enhancing':
        return (
            <div className="flex flex-col items-center justify-center h-full text-center p-4">
                <Sparkles className="h-16 w-16 animate-pulse text-primary mb-4" />
                <h2 className="text-2xl font-bold font-headline">Analyzing with AI...</h2>
                <p className="text-muted-foreground">Please wait while we enhance the data.</p>
            </div>
        )
       case 'uploading':
        return (
            <div className="flex flex-col items-center justify-center h-full text-center p-4">
                <Loader2 className="h-16 w-16 animate-spin text-primary mb-4" />
                <h2 className="text-2xl font-bold font-headline">{uploadProgress.message}</h2>
                {uploadProgress.metaCID && 
                  <div className="text-sm text-muted-foreground mt-4 break-all flex items-center gap-2">
                    <FileJson />
                    <span>IPFS CID: {uploadProgress.metaCID.substring(0,20)}...</span>
                  </div>
                }
                {uploadProgress.txHash && 
                  <a 
                    href={`https://sepolia.etherscan.io/tx/${uploadProgress.txHash}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline mt-2 break-all flex items-center gap-2"
                  >
                    <Hash />
                    <span>View on Etherscan</span>
                  </a>
                }
            </div>
        )
      case 'done':
        return (
            <div className="flex flex-col items-center justify-center h-full text-center p-4">
                <Check className="h-16 w-16 text-green-500 mb-4" />
                <h2 className="text-2xl font-bold font-headline">Delivery Complete!</h2>
                <p className="text-muted-foreground">Redirecting to history...</p>
            </div>
        )
    }
  };

  const stepTitles: Record<Step, string> = {
      scan: '1. Scan Beneficiary QR Code',
      capture: '2. Capture Receipt Photo',
      preview: '3. Preview & Submit',
      enhancing: 'Analyzing with AI',
      uploading: 'Processing Delivery',
      done: 'Completed'
  }

  return (
    <div className="flex flex-col h-full bg-secondary/30">
        <header className="p-4 flex items-center gap-4 bg-card border-b">
            {step !== 'scan' && (
                <Button variant="ghost" size="icon" onClick={() => setStep(step === 'preview' ? 'capture' : 'scan')}>
                    <ChevronLeft />
                </Button>
            )}
            <h2 className="text-lg font-bold">{stepTitles[step]}</h2>
        </header>
        <div className="flex-grow overflow-y-auto">
            {renderStep()}
        </div>
    </div>
  );
}
