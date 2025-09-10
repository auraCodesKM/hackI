'use client';

import dynamic from 'next/dynamic';
import { Skeleton } from '@/components/ui/skeleton';
import type { ReceiptStatus } from '@/lib/types';

interface MapPin {
    id: string;
    position: [number, number];
    status: ReceiptStatus;
    popupContent: string;
}
  
interface CoordinatorMapProps {
    pins: MapPin[];
}

const MapView = dynamic(() => import('@/components/map-view'), {
  ssr: false,
  loading: () => <Skeleton className="h-[500px] w-full" />,
});

export default function CoordinatorMap({ pins }: CoordinatorMapProps) {
    return <MapView pins={pins} />;
}
