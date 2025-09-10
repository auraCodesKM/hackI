'use client';
import 'leaflet/dist/leaflet.css';
import 'leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css';
import "leaflet-defaulticon-compatibility";

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import type { LatLngExpression } from 'leaflet';
import type { ReceiptStatus } from '@/lib/types';
import L from 'leaflet';
import { useState, useEffect } from 'react';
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
}

export default function MapView({ pins, center = [28.6139, 77.2090], zoom = 5 }: MapViewProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return <Skeleton className="h-full w-full" />;
  }

  return (
    <MapContainer
      center={center as LatLngExpression}
      zoom={zoom}
      scrollWheelZoom={true}
      style={{ height: '100%', width: '100%' }}
      className="z-0"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {pins.map((pin) => (
        <Marker key={pin.id} position={pin.position as LatLngExpression} icon={getIcon(pin.status)}>
          <Popup>{pin.popupContent}</Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
