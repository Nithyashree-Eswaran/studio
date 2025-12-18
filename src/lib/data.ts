import type { City, Movie, Theater, Show, Seat } from './types';

export const cities: City[] = [
  { id: 'mumbai', name: 'Mumbai' },
  { id: 'delhi', name: 'Delhi' },
  { id: 'bangalore', name: 'Bangalore' },
  { id: 'chennai', name: 'Chennai' },
  { id: 'kolkata', name: 'Kolkata' },
  { id: 'hyderabad', name: 'Hyderabad' },
];

export const movies: Movie[] = [
  { id: 'm1', title: 'The Galactic Odyssey', description: 'A journey through space and time.', duration: 150, genre: 'Sci-Fi', rating: 8.5, posterImageId: 'movie-poster-1' },
  { id: 'm2', title: 'Love in the City', description: 'A modern romantic comedy.', duration: 125, genre: 'Romance', rating: 7.9, posterImageId: 'movie-poster-2' },
  { id: 'm3', title: 'Cybernetic Revolt', description: 'AI takes over the world.', duration: 140, genre: 'Action', rating: 8.8, posterImageId: 'movie-poster-3' },
  { id: 'm4', title: 'The Last Detective', description: 'A classic who-dun-it mystery.', duration: 110, genre: 'Mystery', rating: 8.2, posterImageId: 'movie-poster-4' },
  { id: 'm5', title: 'Paws and Whiskers', description: 'An animated adventure of two furry friends.', duration: 95, genre: 'Animation', rating: 9.1, posterImageId: 'movie-poster-5' },
];

export const theaters: Theater[] = [
  { id: 't1', name: 'Grand Cinemax', cityId: 'mumbai', address: 'Andheri West' },
  { id: 't2', name: 'Regal Movies', cityId: 'mumbai', address: 'Colaba' },
  { id: 't3', name: 'PVR Plaza', cityId: 'delhi', address: 'Connaught Place' },
  { id: 't4', name: 'INOX Forum', cityId: 'bangalore', address: 'Koramangala' },
];

const generateSeats = (): Seat[][] => {
  const seats: Seat[][] = [];
  const rows = ['A', 'B', 'C', 'D', 'E', 'F'];
  const cols = 10;
  for (let i = 0; i < rows.length; i++) {
    const row: Seat[] = [];
    for (let j = 1; j <= cols; j++) {
      row.push({
        id: `${rows[i]}${j}`,
        row: rows[i],
        number: j,
        status: Math.random() > 0.7 ? 'booked' : 'available',
      });
    }
    seats.push(row);
  }
  return seats;
};

export const shows: Show[] = [
  // Mumbai shows
  { id: 's1', movieId: 'm1', theaterId: 't1', time: '10:00 AM', date: '2024-08-01', seats: generateSeats() },
  { id: 's2', movieId: 'm1', theaterId: 't1', time: '02:00 PM', date: '2024-08-01', seats: generateSeats() },
  { id: 's3', movieId: 'm2', theaterId: 't2', time: '11:30 AM', date: '2024-08-01', seats: generateSeats() },
  { id: 's4', movieId: 'm3', theaterId: 't1', time: '06:00 PM', date: '2024-08-01', seats: generateSeats() },
  { id: 's5', movieId: 'm3', theaterId: 't2', time: '09:00 PM', date: '2024-08-01', seats: generateSeats() },
  // Delhi shows
  { id: 's6', movieId: 'm1', theaterId: 't3', time: '10:00 AM', date: '2024-08-01', seats: generateSeats() },
  { id: 's7', movieId: 'm4', theaterId: 't3', time: '03:00 PM', date: '2024-08-01', seats: generateSeats() },
  // Bangalore shows
  { id: 's8', movieId: 'm2', theaterId: 't4', time: '12:00 PM', date: '2024-08-01', seats: generateSeats() },
  { id: 's9', movieId: 'm5', theaterId: 't4', time: '04:00 PM', date: '2024-08-01', seats: generateSeats() },
];
