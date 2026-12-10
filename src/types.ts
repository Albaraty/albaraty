export interface Booking {
  id: string;
  passengerName: string;
  phone: string;
  passengersCount: number;
  travelDate: string;
  departure: string;
  arrival: string;
  notes?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface TripInfo {
  departureCity: string;
  departurePoint: string;
  arrivalCity: string;
  arrivalPoint: string;
  time: string;
  vehicle: string;
  capacity: number;
}
