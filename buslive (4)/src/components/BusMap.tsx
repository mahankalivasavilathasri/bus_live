import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Bus, Route, Location, Stop } from '../types';
import { MOCK_ROUTES, MOCK_STOPS } from '../constants';

// Fix for default marker icons
const DefaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

// Custom Bus Icon
const createBusIcon = (color: string) => L.divIcon({
  className: 'custom-bus-marker',
  html: `
    <div style="
      background-color: white;
      border: 3px solid ${color};
      border-radius: 50%;
      width: 36px;
      height: 36px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
      transform: rotate(0deg);
      transition: transform 0.5s ease-out;
    ">
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6v6"/><path d="M15 6v6"/><path d="M2 12h19.6"/><path d="M18 18h3s1-1 1-2V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v9c0 1 1 2 1 2h3"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>
    </div>
  `,
  iconSize: [36, 36],
  iconAnchor: [18, 18],
});

const RecenterMap = ({ center, zoom }: { center: [number, number], zoom: number }) => {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
};

interface BusMapProps {
  buses: Bus[];
  userLocation: Location | null;
  selectedBusId: string | null;
  onBusSelect: (busId: string) => void;
}

export default function BusMap({ buses, userLocation, selectedBusId, onBusSelect }: BusMapProps) {
  const [mapCenter, setMapCenter] = useState<[number, number]>([16.5020, 80.6480]); // Default to Vijayawada Autonagar area

  useEffect(() => {
    if (userLocation) {
      setMapCenter([userLocation.lat, userLocation.lng]);
    }
  }, [userLocation]);

  return (
    <MapContainer
      center={mapCenter}
      zoom={13}
      style={{ height: '100%', width: '100%' }}
      zoomControl={false}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      
      <RecenterMap center={mapCenter} zoom={13} />

      {/* User Location Marker */}
      {userLocation && (
        <Marker 
          position={[userLocation.lat, userLocation.lng]}
          icon={L.divIcon({
            className: 'user-marker',
            html: `
              <div class="relative flex items-center justify-center">
                <div class="absolute w-8 h-8 bg-brand-secondary/30 rounded-full animate-ping"></div>
                <div class="w-4 h-4 bg-brand-secondary border-2 border-white rounded-full shadow-lg"></div>
              </div>
            `,
            iconSize: [16, 16],
            iconAnchor: [8, 8],
          })}
        />
      )}

      {/* Route Polylines */}
      {MOCK_ROUTES.map(route => (
        <Polyline 
          key={route.routeId}
          positions={route.polyline.map(p => [p.lat, p.lng] as [number, number])}
          pathOptions={{ color: route.color, weight: 6, opacity: 0.6, lineJoin: 'round' }}
        />
      ))}

      {/* Bus Stops */}
      {MOCK_STOPS.map(stop => (
        <Marker
          key={stop.stopId}
          position={[stop.location.lat, stop.location.lng]}
          icon={L.divIcon({
            className: 'stop-marker',
            html: `<div class="w-3 h-3 bg-white border-2 border-slate-400 rounded-full"></div>`,
            iconSize: [12, 12],
            iconAnchor: [6, 6],
          })}
        >
          <Popup>{stop.name}</Popup>
        </Marker>
      ))}

      {/* Live Buses */}
      {buses.map(bus => {
        const route = MOCK_ROUTES.find(r => r.routeId === bus.routeId);
        return (
          <Marker
            key={bus.busId}
            position={[bus.currentLocation.lat, bus.currentLocation.lng]}
            icon={createBusIcon(route?.color || '#3b82f6')}
            eventHandlers={{
              click: () => onBusSelect(bus.busId)
            }}
          >
            <Popup>
              <div className="text-sm font-medium">
                Bus {bus.busNumber} - {route?.name}
                <div className="text-xs text-slate-500 mt-1">Status: {bus.status}</div>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}
