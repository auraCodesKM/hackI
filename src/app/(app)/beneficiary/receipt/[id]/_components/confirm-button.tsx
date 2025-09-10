'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { confirmReceipt } from '@/lib/api';
import { Loader2, CheckCircle } from 'lucide-react';

interface ConfirmButtonProps {
    receiptId: string;
    beneficiaryId: string;
}

export default function ConfirmButton({ receiptId, beneficiaryId }: ConfirmButtonProps) {
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();
    const { toast } = useToast();

    const handleConfirm = async () => {
        setIsLoading(true);
        try {
            await confirmReceipt(receiptId, beneficiaryId);
            toast({
                title: 'Receipt Confirmed',
                description: 'Thank you for your confirmation.',
                variant: 'default'
            });
            router.refresh();
        } catch (error) {
            console.error('Failed to confirm receipt', error);
            toast({
                title: 'Confirmation Failed',
                description: 'Could not confirm receipt. Please try again.',
                variant: 'destructive'
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Button onClick={handleConfirm} disabled={isLoading} className="w-full h-14 text-lg">
            {isLoading ? <Loader2 className="animate-spin" /> : <CheckCircle className="mr-2"/>}
            Confirm Received
        </Button>
    )
}
