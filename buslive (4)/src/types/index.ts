export interface Location {
  lat: number;
  lng: number;
}

export type UserRole = 'passenger' | 'driver';
export type Occupancy = 'empty' | 'moderate' | 'full';
export type BusStatus = 'online' | 'offline';

export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  role: UserRole;
  createdAt: string;
  photoURL?: string;
  busNumber?: string;
  startPoint?: string;
  endPoint?: string;
}

export interface Bus {
  busId: string;
  busNumber: string;
  driverId: string;
  routeId: string;
  currentLocation: Location;
  status: BusStatus;
  occupancy: Occupancy;
  lastUpdated: string;
  eta: string;
  delay: number;
  direction?: 'forward' | 'backward';
}

export interface Route {
  routeId: string;
  name: string;
  color: string;
  stops: string[];
  polyline: Location[];
}

export interface Stop {
  stopId: string;
  name: string;
  location: Location;
}
