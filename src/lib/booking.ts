import { shows, movies, theaters, mockUser } from './data';
import type { Booking, Show, Seat, SeatStatus } from './types';

// This is a workaround to simulate a persistent in-memory store in a Next.js server environment.
// In a real application, this would be handled by a proper database and Redis instance.
const globalForBooking = global as typeof global & {
  _inMemoryShows?: Show[];
  _inMemoryBookings?: Map<string, Booking>;
  _seatLocks?: Map<string, { userId: string; expiry: number }>;
};

// Initialize the "database" only once
if (!globalForBooking._inMemoryShows) {
  // Deep copy the initial data to avoid modifying the source data module
  globalForBooking._inMemoryShows = JSON.parse(JSON.stringify(shows));
}
if (!globalForBooking._inMemoryBookings) {
  globalForBooking._inMemoryBookings = new Map<string, Booking>();
  // Create a mock booking for the mock user
  const mockBooking: Booking = {
    id: `B${Date.now()}`,
    userId: 'user-123',
    showId: 's1000',
    movieTitle: 'Leo',
    posterImageId: 'leo-poster',
    theaterName: 'Cineplex Cinemas',
    showTime: '2024-08-01 at 10:00 AM',
    seatNumbers: ['F5', 'F6'],
    bookingTime: new Date(),
  };
  globalForBooking._inMemoryBookings.set(mockBooking.id, mockBooking);
}
if (!globalForBooking._seatLocks) {
  globalForBooking._seatLocks = new Map<string, { userId: string; expiry: number }>();
}

const inMemoryShows = globalForBooking._inMemoryShows;
const inMemoryBookings = globalForBooking._inMemoryBookings;
const seatLocks = globalForBooking._seatLocks;

const LOCK_DURATION = 5 * 60 * 1000; // 5 minutes

export async function getShowDetails(showId: string) {
  let show = inMemoryShows.find((s) => s.id === showId);
  if (!show) return null;

  const showForRequest: Show = JSON.parse(JSON.stringify(show));
  const movie = movies.find((m) => m.id === showForRequest.movieId);
  const theater = theaters.find((t) => t.id === showForRequest.theaterId);

  const now = Date.now();
  for (const row of showForRequest.seats) {
    for (const seat of row) {
      if (seat.isGap) continue;
      const lockKey = `${showId}-${seat.id}`;
      const lock = seatLocks.get(lockKey);
      
      if (lock && lock.expiry < now) {
        seatLocks.delete(lockKey);
      }
      
      if (seat.status !== 'booked') {
        seat.status = seatLocks.has(lockKey) ? 'locked' : 'available';
      }
    }
  }

  return { show: showForRequest, movie, theater };
}

export async function lockSeat(showId: string, seatId: string, userId: string): Promise<{ success: boolean; error?: string }> {
  const lockKey = `${showId}-${seatId}`;
  const now = Date.now();
  const existingLock = seatLocks.get(lockKey);

  const show = inMemoryShows.find((s) => s.id === showId);
  const seat = show?.seats.flat().find((s) => s.id === seatId);
  if (!seat || seat.status === 'booked') {
    return { success: false, error: 'Seat is already booked.' };
  }

  if (existingLock && existingLock.expiry > now) {
    if (existingLock.userId !== userId) {
      return { success: false, error: 'Seat is temporarily locked by another user.' };
    }
  }

  seatLocks.set(lockKey, { userId, expiry: now + LOCK_DURATION });
  return { success: true };
}

export async function releaseSeat(showId: string, seatId: string, userId: string): Promise<{ success: boolean }> {
  const lockKey = `${showId}-${seatId}`;
  const lock = seatLocks.get(lockKey);

  if (lock && lock.userId === userId) {
    seatLocks.delete(lockKey);
  }
  return { success: true };
}

export async function confirmBooking(showId: string, seatIds: string[], userId: string): Promise<{ success: boolean; booking?: Booking; error?: string }> {
  const now = Date.now();

  for (const seatId of seatIds) {
    const lockKey = `${showId}-${seatId}`;
    const lock = seatLocks.get(lockKey);
    if (!lock || lock.userId !== userId || lock.expiry < now) {
      for (const sId of seatIds) {
          const lk = `${showId}-${sId}`;
          if (seatLocks.get(lk)?.userId === userId) {
              seatLocks.delete(lk);
          }
      }
      return { success: false, error: 'Your seat lock expired or was invalid. Please try again.' };
    }
  }

  const showIndex = inMemoryShows.findIndex((s) => s.id === showId);
  if (showIndex === -1) return { success: false, error: 'Show not found.' };

  const movie = movies.find((m) => m.id === inMemoryShows[showIndex].movieId);
  const theater = theaters.find((t) => t.id === inMemoryShows[showIndex].theaterId);
  if (!movie || !theater) return { success: false, error: 'Movie or Theater not found.' };

  const bookedSeatNumbers: string[] = [];
  for (const seatId of seatIds) {
    const seat = inMemoryShows[showIndex].seats.flat().find((s) => s.id === seatId);
    if (!seat || seat.status === 'booked') {
      return { success: false, error: `Seat ${seat?.row}${seat?.number} was just booked. Please select another seat.` };
    }
    seat.status = 'booked';
    bookedSeatNumbers.push(`${seat.row}${seat.number}`);
  }

  const bookingId = `B${Date.now()}`;
  const newBooking: Booking = {
    id: bookingId,
    userId,
    showId,
    movieTitle: movie.title,
    theaterName: theater.name,
    showTime: `${inMemoryShows[showIndex].date} at ${inMemoryShows[showIndex].time}`,
    seatNumbers: bookedSeatNumbers.sort(),
    bookingTime: new Date(),
    posterImageId: movie.posterImageId,
  };
  inMemoryBookings.set(bookingId, newBooking);

  for (const seatId of seatIds) {
    seatLocks.delete(`${showId}-${seatId}`);
  }

  return { success: true, booking: newBooking };
}

export async function getBookingDetails(bookingId: string) {
  return inMemoryBookings.get(bookingId);
}

export async function getBookingsForUser(userId: string) {
    const userBookings: Booking[] = [];
    for (const booking of inMemoryBookings.values()) {
        if (booking.userId === userId) {
            userBookings.push(booking);
        }
    }
    return userBookings.sort((a, b) => b.bookingTime.getTime() - a.bookingTime.getTime());
}

export async function getUserProfile(userId: string) {
    // In a real app, this would fetch from Firebase. Here, we return the mock user.
    if (userId === mockUser.id) {
        return mockUser;
    }
    return null;
}
