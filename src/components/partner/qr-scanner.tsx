'use client';
import { useEffect, useState } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { QrCode } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface QRScannerProps {
  onScanSuccess: (decodedText: string) => void;
}

const QRScanner = ({ onScanSuccess }: QRScannerProps) => {
  const [manualId, setManualId] = useState('');
  const [showManual, setShowManual] = useState(false);

  useEffect(() => {
    let scanner: Html5QrcodeScanner;

    const startScanner = () => {
      scanner = new Html5QrcodeScanner(
        'qr-reader',
        { fps: 10, qrbox: { width: 250, height: 250 } },
        false
      );
      scanner.render(onScanSuccess, (error) => {
        // console.warn(`QR scan error: ${error}`);
      });
    }

    Html5QrcodeScanner.getCameras().then(cameras => {
        if(cameras && cameras.length > 0){
            startScanner();
        } else {
            setShowManual(true);
        }
    }).catch(err => {
        console.error("Camera access error:", err);
        setShowManual(true);
    });

    return () => {
      if (scanner) {
        scanner.clear().catch(error => {
          console.error('Failed to clear html5-qrcode-scanner.', error);
        });
      }
    };
  }, [onScanSuccess]);

  const handleManualSubmit = () => {
      if (manualId) {
          onScanSuccess(JSON.stringify({ beneficiaryId: manualId }));
      }
  }

  return (
    <div className="p-4 text-center">
      <div id="qr-reader" className={showManual ? 'hidden' : ''}></div>
      {showManual && (
        <div className="space-y-4 max-w-sm mx-auto mt-8">
            <QrCode className="h-16 w-16 mx-auto text-muted-foreground"/>
            <h3 className="font-bold">Camera not found or permission denied.</h3>
            <p className="text-muted-foreground">Please enter the Beneficiary ID manually.</p>
            <div className="flex gap-2">
                <Input placeholder="Enter Beneficiary ID" value={manualId} onChange={(e) => setManualId(e.target.value)} />
                <Button onClick={handleManualSubmit}>Submit</Button>
            </div>
        </div>
      )}
    </div>
  );
};

export default QRScanner;
