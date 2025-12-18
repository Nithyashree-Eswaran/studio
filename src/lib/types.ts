export interface User {
  id: string;
  email: string;
  name: string;
}

export interface City {
  id: string;
  name: string;
}

export interface Movie {
  id: string;
  title: string;
  description: string;
  duration: number; // in minutes
  genre: string;
  rating: number; // out of 10
  posterImageId: string;
}

export interface Theater {
  id: string;
  name: string;
  cityId: string;
  address: string;
}

export type SeatStatus = 'available' | 'selected' | 'locked' | 'booked';

export interface Seat {
  id: string;
  row: string;
  number: number;
  status: SeatStatus;
}

export interface Show {
  id: string;
  movieId: string;
  theaterId: string;
  time: string;
  date: string; // YYYY-MM-DD
  seats: Seat[][];
}

export interface Booking {
  id: string;
  userId: string;
  showId: string;
  movieTitle: string;
  theaterName: string;
  showTime: string;
  seatNumbers: string[];
  bookingTime: Date;
}
