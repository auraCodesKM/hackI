'use client';
import 'leaflet/dist/leaflet.css';
import 'leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css';
import 'leaflet-defaulticon-compatibility';

import { useEffect, useRef } from 'react';
import L, { type LatLngExpression } from 'leaflet';
import type { ReceiptStatus } from '@/lib/types';
import { Skeleton } from './ui/skeleton';

interface MapPin {
  id: string;
  position: [number, number];
  status: ReceiptStatus;
  popupContent: string;
}

interface MapViewProps {
  pins: MapPin[];
  center?: [number, number];
  zoom?: number;
}

const getIcon = (status: ReceiptStatus) => {
  const colorMap = {
    PENDING: 'yellow',
    ANCHORED: 'green',
    CONFIRMED: 'green',
    FLAGGED: 'red',
    INVALID: 'purple',
  };
  const color = colorMap[status] || 'grey';
  return new L.Icon({
    iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-${color}.png`,
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  });
};

export default function MapView({ pins, center = [28.6139, 77.2090], zoom = 11 }: MapViewProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    // Only run this effect on the client
    if (typeof window === 'undefined' || !mapContainerRef.current) return;
    
    // Prevent re-initialization
    if (mapInstanceRef.current) return;

    // Initialize map
    mapInstanceRef.current = L.map(mapContainerRef.current).setView(
      center as LatLngExpression,
      zoom
    );

    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(mapInstanceRef.current);
    
    // Add markers
    pins.forEach((pin) => {
      L.marker(pin.position as LatLngExpression, { icon: getIcon(pin.status) })
        .addTo(mapInstanceRef.current!)
        .bindPopup(pin.popupContent);
    });

    // Cleanup function to run when component unmounts
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [pins, center, zoom]); // Rerun effect if these props change, although Leaflet handles updates internally. The check for mapInstanceRef prevents re-init.

  return (
      <div 
        ref={mapContainerRef} 
        style={{ height: '100%', width: '100%' }} 
        className="z-0"
      />
  );
}
