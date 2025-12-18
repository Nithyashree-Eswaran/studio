import type { City, Movie, Theater, Show, Seat, MovieCategory } from './types';

export const cities: City[] = [
  { id: 'mumbai', name: 'Mumbai' },
  { id: 'delhi', name: 'Delhi' },
  { id: 'bangalore', name: 'Bangalore' },
  { id: 'chennai', name: 'Chennai' },
  { id: 'kolkata', name: 'Kolkata' },
  { id: 'hyderabad', name: 'Hyderabad' },
];

export const movieCategories: MovieCategory[] = [
    { id: 'hollywood', name: 'Hollywood' },
    { id: 'bollywood', name: 'Bollywood' },
    { id: 'kollywood', name: 'Kollywood' },
    { id: 'korean', name: 'Korean' },
    { id: 'japanese', name: 'Japanese' },
];

export const genres = [
    'Action', 'Comedy', 'Drama', 'Sci-Fi', 'Romance', 'Thriller', 'Horror', 'Animation', 'Mystery'
];

export const movies: Movie[] = [
  { id: 'm1', title: 'The Galactic Odyssey', description: 'A journey through space and time.', duration: 150, genres: ['Sci-Fi', 'Adventure'], rating: 8.5, posterImageId: 'movie-poster-1', categoryId: 'hollywood' },
  { id: 'm2', title: 'Love in the City', description: 'A modern romantic comedy.', duration: 125, genres: ['Romance', 'Comedy'], rating: 7.9, posterImageId: 'movie-poster-2', categoryId: 'bollywood' },
  { id: 'm3', title: 'Cybernetic Revolt', description: 'AI takes over the world.', duration: 140, genres: ['Action', 'Sci-Fi'], rating: 8.8, posterImageId: 'movie-poster-3', categoryId: 'hollywood' },
  { id: 'm4', title: 'The Last Detective', description: 'A classic who-dun-it mystery.', duration: 110, genres: ['Mystery', 'Thriller'], rating: 8.2, posterImageId: 'movie-poster-4', categoryId: 'hollywood' },
  { id: 'm5', title: 'Paws and Whiskers', description: 'An animated adventure of two furry friends.', duration: 95, genres: ['Animation', 'Family'], rating: 9.1, posterImageId: 'movie-poster-5', categoryId: 'hollywood' },
  { id: 'm6', title: 'Chennai Express 2', description: 'A thrilling ride through South India.', duration: 160, genres: ['Action', 'Comedy'], rating: 7.5, posterImageId: 'movie-poster-1', categoryId: 'kollywood' },
  { id: 'm7', title: 'Seoul Searching', description: 'A story of finding oneself in a new city.', duration: 118, genres: ['Drama', 'Romance'], rating: 8.1, posterImageId: 'movie-poster-2', categoryId: 'korean' },
  { id: 'm8', title: 'Tokyo Drift: The Anime', description: 'High-octane animated racing.', duration: 105, genres: ['Animation', 'Action'], rating: 8.4, posterImageId: 'movie-poster-3', categoryId: 'japanese' },
  { id: 'm9', title: 'Mumbai Saga', description: 'A gritty story of the Mumbai underworld.', duration: 155, genres: ['Action', 'Drama', 'Crime'], rating: 8.9, posterImageId: 'movie-poster-4', categoryId: 'bollywood' },
];

export const theaters: Theater[] = [
  { id: 't1', name: 'Grand Cinemax', cityId: 'mumbai', address: 'Andheri West' },
  { id: 't2', name: 'Regal Movies', cityId: 'mumbai', address: 'Colaba' },
  { id: 't3', name: 'PVR Plaza', cityId: 'delhi', address: 'Connaught Place' },
  { id: 't4', name: 'INOX Forum', cityId: 'bangalore', address: 'Koramangala' },
  { id: 't5', name: 'Sathyam Cinemas', cityId: 'chennai', address: 'Royapettah' },
  { id: 't6', name: 'Prasads IMAX', cityId: 'hyderabad', address: 'Tank Bund Road' },
  { id: 't7', name: 'Nandan', cityId: 'kolkata', address: 'AJC Bose Road' },
];

const generateSeats = (): Seat[][] => {
  const seats: Seat[][] = [];
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
  const cols = 12;
  for (let i = 0; i < rows.length; i++) {
    const row: Seat[] = [];
    for (let j = 1; j <= cols; j++) {
      row.push({
        id: `${rows[i]}${j}`,
        row: rows[i],
        number: j,
        status: Math.random() > 0.8 ? 'booked' : 'available', // More seats available
      });
    }
    seats.push(row);
  }
  return seats;
};

export const shows: Show[] = [
  // Mumbai shows
  { id: 's1', movieId: 'm1', theaterId: 't1', time: '10:00 AM', date: '2024-08-01', seats: generateSeats() },
  { id: 's2', movieId: 'm3', theaterId: 't1', time: '02:00 PM', date: '2024-08-01', seats: generateSeats() },
  { id: 's3', movieId: 'm2', theaterId: 't2', time: '11:30 AM', date: '2024-08-01', seats: generateSeats() },
  { id: 's4', movieId: 'm9', theaterId: 't1', time: '06:00 PM', date: '2024-08-01', seats: generateSeats() },
  { id: 's5', movieId: 'm9', theaterId: 't2', time: '09:00 PM', date: '2024-08-01', seats: generateSeats() },
  // Delhi shows
  { id: 's6', movieId: 'm3', theaterId: 't3', time: '10:00 AM', date: '2024-08-01', seats: generateSeats() },
  { id: 's7', movieId: 'm4', theaterId: 't3', time: '03:00 PM', date: '2024-08-01', seats: generateSeats() },
  // Bangalore shows
  { id: 's8', movieId: 'm5', theaterId: 't4', time: '12:00 PM', date: '2024-08-01', seats: generateSeats() },
  { id: 's9', movieId: 'm1', theaterId: 't4', time: '04:00 PM', date: '2024-08-01', seats: generateSeats() },
  // Chennai shows
  { id: 's10', movieId: 'm6', theaterId: 't5', time: '10:30 AM', date: '2024-08-01', seats: generateSeats() },
  { id: 's11', movieId: 'm1', theaterId: 't5', time: '07:00 PM', date: '2024-08-01', seats: generateSeats() },
   // Hyderabad shows
  { id: 's12', movieId: 'm9', theaterId: 't6', time: '11:00 AM', date: '2024-08-01', seats: generateSeats() },
  { id: 's13', movieId: 'm7', theaterId: 't6', time: '02:30 PM', date: '2024-08-01', seats: generateSeats() },
  // Kolkata shows
  { id: 's14', movieId: 'm2', theaterId: 't7', time: '05:00 PM', date: '2024-08-01', seats: generateSeats() },
  { id: 's15', movieId: 'm8', theaterId: 't7', time: '08:00 PM', date: '2024-08-01', seats: generateSeats() },
];
