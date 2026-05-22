'use client'
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Исправляем иконки (Next.js их иногда теряет)
const icon = L.icon({
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

export default function Map({ points }: { points: any[] }) {
  // Координаты центра Алматы
  const center: [number, number] = [43.2389, 76.8897];

  return (
    <MapContainer center={center} zoom={13} style={{ height: '100%', width: '100%' }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      
      {points.map((p) => (
        <React.Fragment key={p.id}>
          {/* Маркер заведения */}
          <Marker position={[p.lat, p.lng]} icon={icon}>
            <Popup>
              <div className="text-slate-900">
                <p className="font-bold">{p.business_name}</p>
                <p>{p.waste_type}: {p.weight} кг</p>
                <p className="text-xs text-slate-500">Статус: {p.status}</p>
              </div>
            </Popup>
          </Marker>

          {/* Визуализация AI-радиуса (решение проблемы) */}
          {/* Если вес большой, рисуем зону влияния */}
          <Circle 
            center={[p.lat, p.lng]} 
            radius={p.weight * 50} 
            pathOptions={{ color: p.weight > 15 ? 'red' : 'emerald', fillColor: 'emerald', fillOpacity: 0.1 }} 
          />
        </React.Fragment>
      ))}
    </MapContainer>
  );
}
import React from 'react';