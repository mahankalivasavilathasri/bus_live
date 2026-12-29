import { Route, Stop } from './types';

export const MOCK_STOPS: Stop[] = [
  { stopId: 's1', name: 'Autonagar', location: { lat: 16.4955, lng: 80.6780 } },
  { stopId: 's2', name: 'Benz Circle', location: { lat: 16.5020, lng: 80.6480 } },
  { stopId: 's3', name: 'PNBS', location: { lat: 16.5150, lng: 80.6200 } },
  { stopId: 's4', name: 'Kaleswararao Market', location: { lat: 16.5115, lng: 80.6120 } },
  { stopId: 's5', name: 'Panta Kaluva Road', location: { lat: 16.4980, lng: 80.6650 } },
];

export const MOCK_ROUTES: Route[] = [
  {
    routeId: 'r1',
    name: '5SG: Autonagar ↔ Market',
    color: '#22c55e', // Green
    stops: ['s1', 's5', 's2', 's3', 's4'],
    polyline: [
      { lat: 16.4955, lng: 80.6780 },
      { lat: 16.4980, lng: 80.6650 },
      { lat: 16.5020, lng: 80.6480 },
      { lat: 16.5150, lng: 80.6200 },
      { lat: 16.5115, lng: 80.6120 },
    ],
  },
  {
    routeId: 'r2',
    name: '5G: Autonagar ↔ Market',
    color: '#3b82f6', // Blue
    stops: ['s1', 's2', 's3', 's4'],
    polyline: [
      { lat: 16.4955, lng: 80.6780 },
      { lat: 16.5020, lng: 80.6480 },
      { lat: 16.5150, lng: 80.6200 },
      { lat: 16.5115, lng: 80.6120 },
    ],
  },
  {
    routeId: 'r3',
    name: '333: Kaleswararao ↔ Autonagar',
    color: '#ef4444', // Red
    stops: ['s4', 's3', 's2', 's1'],
    polyline: [
      { lat: 16.5115, lng: 80.6120 },
      { lat: 16.5150, lng: 80.6200 },
      { lat: 16.5020, lng: 80.6480 },
      { lat: 16.4955, lng: 80.6780 },
    ],
  },
  {
    routeId: 'r4',
    name: '77: Autonagar Circle route',
    color: '#eab308', // Yellow (eab308 is better visibility than pure yellow)
    stops: ['s1', 's5', 's2', 's1'],
    polyline: [
      { lat: 16.4955, lng: 80.6780 },
      { lat: 16.4980, lng: 80.6650 },
      { lat: 16.5020, lng: 80.6480 },
      { lat: 16.4955, lng: 80.6780 },
    ],
  },
];
