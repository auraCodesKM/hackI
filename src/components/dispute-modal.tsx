'use client';
import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { flagReceipt } from '@/lib/api';
import type { Receipt } from '@/lib/types';
import { AlertTriangle, Loader2, Camera, X } from 'lucide-react';
import Image from 'next/image';

export default function DisputeModal({ receipt }: { receipt: Receipt }) {
  const [reason, setReason] = useState('');
  const [evidencePhoto, setEvidencePhoto] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setEvidencePhoto(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };
  
  const handleRemovePhoto = () => {
      setEvidencePhoto(null);
      if(previewUrl) {
          URL.revokeObjectURL(previewUrl);
          setPreviewUrl(null);
      }
      if(fileInputRef.current) {
          fileInputRef.current.value = "";
      }
  }

  const handleSubmit = async () => {
    if (!reason) {
      toast({
        title: 'Reason required',
        description: 'Please provide a reason for the dispute.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    try {
      await flagReceipt(receipt.receiptId, reason, evidencePhoto || undefined);
      toast({
        title: 'Issue Reported',
        description: 'Your report has been submitted for review.',
        variant: 'default',
      });
      setOpen(false);
      router.refresh();
    } catch (error) {
      console.error('Failed to flag receipt', error);
      toast({
        title: 'Submission Failed',
        description: 'Could not submit your report. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="destructive" className="w-full h-14 text-lg">
            <AlertTriangle className="mr-2" />
            Report Issue
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Report an Issue</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label htmlFor="reason">Reason for dispute</Label>
            <Textarea
              id="reason"
              placeholder="e.g., I did not receive the full quantity of rice."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="evidence">Evidence Photo (Optional)</Label>
            {previewUrl ? (
                <div className="relative w-32 h-32 mt-2">
                    <Image src={previewUrl} alt="Evidence preview" layout="fill" objectFit="cover" className="rounded-md" />
                    <Button size="icon" variant="destructive" className="absolute -top-2 -right-2 h-6 w-6 rounded-full" onClick={handleRemovePhoto}>
                        <X className="h-4 w-4" />
                    </Button>
                </div>
            ) : (
                <Button variant="outline" className="w-full mt-2" onClick={() => fileInputRef.current?.click()}>
                    <Camera className="mr-2 h-4 w-4" />
                    Add Photo
                </Button>
            )}
            <Input
              id="evidence"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
              ref={fileInputRef}
            />
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline" disabled={isLoading}>Cancel</Button>
          </DialogClose>
          <Button onClick={handleSubmit} disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Submit Report
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
