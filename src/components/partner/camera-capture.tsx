'use client';
import { useRef, useEffect, useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Camera, RefreshCcw, Upload } from 'lucide-react';

interface CameraCaptureProps {
  onCapture: (file: File, preview: string) => void;
}

const CameraCapture = ({ onCapture }: CameraCaptureProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [showFallback, setShowFallback] = useState(false);

  const startCamera = useCallback(async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setShowFallback(false);
    } catch (err) {
      console.error('Error accessing camera:', err);
      setShowFallback(true);
    }
  }, []);

  useEffect(() => {
    startCamera();
    return () => {
      stream?.getTracks().forEach((track) => track.stop());
    };
  }, [startCamera, stream]);

  const handleCapture = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (video && canvas) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      context?.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
      canvas.toBlob((blob) => {
        if (blob) {
          const file = new File([blob], 'receipt.jpg', { type: 'image/jpeg' });
          const preview = URL.createObjectURL(file);
          onCapture(file, preview);
        }
      }, 'image/jpeg');
    }
  };
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if(file) {
          const preview = URL.createObjectURL(file);
          onCapture(file, preview);
      }
  }

  if (showFallback) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-4 space-y-4 text-center">
        <Camera className="h-16 w-16 text-muted-foreground" />
        <h3 className="font-bold">Could not access camera.</h3>
        <p className="text-muted-foreground">Please upload a photo of the receipt instead.</p>
        <Button onClick={() => fileInputRef.current?.click()}>
            <Upload className="mr-2 h-4 w-4"/>
            Upload Photo
        </Button>
        <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center bg-black">
      <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
      <canvas ref={canvasRef} className="hidden" />
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-black/50 flex justify-center gap-4">
        <Button
          size="lg"
          className="h-16 w-16 rounded-full"
          onClick={handleCapture}
        >
          <Camera className="h-8 w-8" />
        </Button>
      </div>
    </div>
  );
};

export default CameraCapture;
