
import { shows, movies, theaters } from './data';
import type { Booking, Show, Seat, SeatStatus } from './types';

// IN-MEMORY DATA STORE (Simulating Database and Redis)
// This needs to be a singleton-like instance to persist across requests in a dev environment.
const globalWithBookingData = global as typeof global & {
  inMemoryShows: Show[];
  inMemoryBookings: Map<string, Booking>;
  seatLocks: Map<string, { userId: string; expiry: number }>;
};

// Initialize only once
if (!globalWithBookingData.inMemoryShows) {
  globalWithBookingData.inMemoryShows = JSON.parse(JSON.stringify(shows)); // Deep copy to allow mutation
}
if (!globalWithBookingData.inMemoryBookings) {
    globalWithBookingData.inMemoryBookings = new Map<string, Booking>();
}
if (!globalWithBookingData.seatLocks) {
    globalWithBookingData.seatLocks = new Map<string, { userId: string; expiry: number }>();
}

const inMemoryShows = globalWithBookingData.inMemoryShows;
const inMemoryBookings = globalWithBookingData.inMemoryBookings;
const seatLocks = globalWithBookingData.seatLocks;


const LOCK_DURATION = 5 * 60 * 1000; // 5 minutes in milliseconds

/**
 * Retrieves all data related to a specific show.
 * In a real app, this might involve joins or multiple queries.
 */
export async function getShowDetails(showId: string) {
  let show = inMemoryShows.find((s) => s.id === showId);
  if (!show) return null;

  // Clone the show object to avoid in-place mutations affecting the "DB" state directly during a request
  const showForRequest: Show = JSON.parse(JSON.stringify(show));

  const movie = movies.find((m) => m.id === showForRequest.movieId);
  const theater = theaters.find((t) => t.id === showForRequest.theaterId);

  // Check for expired locks and update seat status for the current request
  const now = Date.now();
  for (const row of showForRequest.seats) {
    for (const seat of row) {
      if (seat.isGap) continue;
      const lockKey = `${showId}-${seat.id}`;
      const lock = seatLocks.get(lockKey);
      
      // If a lock exists but is expired, remove it.
      if (lock && lock.expiry < now) {
        seatLocks.delete(lockKey);
      }
      
      // Determine the current status for the UI. If it's not permanently booked,
      // its status is determined by the current lock state.
      if (seat.status !== 'booked') {
        seat.status = seatLocks.has(lockKey) ? 'locked' : 'available';
      }
    }
  }

  return { show: showForRequest, movie, theater };
}


/**
 * SYSTEM DESIGN NOTE: CONCURRENCY HANDLING (SEAT LOCKING)
 * This function simulates an atomic "set-if-not-exists" operation with an expiration time,
 * which is a fundamental pattern for handling concurrency in distributed systems.
 *
 * In Redis, this would be achieved with the command:
 * `SET lock_key user_id EX lock_duration NX`
 *
 * - `SET lock_key user_id`: Sets the value of `lock_key` to `user_id`.
 * - `EX lock_duration`: Sets an automatic expiration time for the key (e.g., 300 seconds).
 * - `NX` (Not Exists): This is the crucial part. The command will only succeed if `lock_key` does not already exist.
 *
 * This single, atomic command prevents race conditions where multiple users might check for a seat's availability
 * and then try to book it simultaneously. The first user to execute the `SET...NX` command "wins" the lock.
 */
export async function lockSeat(showId: string, seatId: string, userId: string): Promise<{ success: boolean; error?: string }> {
  const lockKey = `${showId}-${seatId}`;
  const now = Date.now();
  const existingLock = seatLocks.get(lockKey);

  // 1. Check if the seat is already permanently booked
  const show = inMemoryShows.find((s) => s.id === showId);
  const seat = show?.seats.flat().find((s) => s.id === seatId);
  if (!seat || seat.status === 'booked') {
    return { success: false, error: 'Seat is already booked.' };
  }

  // 2. Check for an existing, non-expired lock
  if (existingLock && existingLock.expiry > now) {
    if (existingLock.userId !== userId) {
      return { success: false, error: 'Seat is temporarily locked by another user.' };
    }
    // If locked by the same user, just refresh the lock
  }

  // 3. Attempt to acquire the lock (The `SET...NX` operation)
  seatLocks.set(lockKey, { userId, expiry: now + LOCK_DURATION });
  return { success: true };
}

/**
 * SYSTEM DESIGN NOTE: RELEASING LOCKS
 * When a user navigates away or their session expires, locks must be released.
 * In Redis, this is a simple `DEL lock_key` command.
 * It's often wrapped in a check to ensure a user can only delete their own lock.
 */
export async function releaseSeat(showId: string, seatId: string, userId: string): Promise<{ success: boolean }> {
  const lockKey = `${showId}-${seatId}`;
  const lock = seatLocks.get(lockKey);

  // Only the user who holds the lock can release it
  if (lock && lock.userId === userId) {
    seatLocks.delete(lockKey);
  }
  return { success: true };
}

/**
 * SYSTEM DESIGN NOTE: CONFIRMING A BOOKING
 * This simulates a transactional process.
 * 1. Verify that the user still holds the locks for all selected seats.
 * 2. If verification passes, update the seat status in the database from 'available' to 'booked' (a permanent change).
 * 3. Create a booking record in the database.
 * 4. Delete the temporary seat locks from Redis.
 *
 * This process must be atomic. If any step fails, the entire transaction should be rolled back (e.g., locks released).
 */
export async function confirmBooking(showId: string, seatIds: string[], userId: string): Promise<{ success: boolean; booking?: Booking; error?: string }> {
  const now = Date.now();

  // 1. Verify all locks are held by the current user
  for (const seatId of seatIds) {
    const lockKey = `${showId}-${seatId}`;
    const lock = seatLocks.get(lockKey);
    if (!lock || lock.userId !== userId || lock.expiry < now) {
      // If a lock is invalid, release all other locks held by this user for this show and fail.
      for (const sId of seatIds) {
          const lk = `${showId}-${sId}`;
          if (seatLocks.get(lk)?.userId === userId) {
              seatLocks.delete(lk);
          }
      }
      return { success: false, error: 'Your seat lock expired or was invalid. Please try again.' };
    }
  }

  // 2. Atomically update seat status and create booking
  const showIndex = inMemoryShows.findIndex((s) => s.id === showId);
  if (showIndex === -1) return { success: false, error: 'Show not found.' };

  const movie = movies.find((m) => m.id === inMemoryShows[showIndex].movieId);
  const theater = theaters.find((t) => t.id === inMemoryShows[showIndex].theaterId);
  if (!movie || !theater) return { success: false, error: 'Movie or Theater not found.' };

  const bookedSeatNumbers: string[] = [];
  for (const seatId of seatIds) {
    const seat = inMemoryShows[showIndex].seats.flat().find((s) => s.id === seatId);
    if (!seat || seat.status === 'booked') {
      // This is a race condition - another user booked it after we locked.
      // In a real DB, a transaction would fail here. We simulate this by failing the booking.
      return { success: false, error: `Seat ${seat?.row}${seat?.number} was just booked. Please select another seat.` };
    }
    seat.status = 'booked'; // Make the booking permanent
    bookedSeatNumbers.push(`${seat.row}${seat.number}`);
  }

  // 3. Create booking record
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
  };
  inMemoryBookings.set(bookingId, newBooking);

  // 4. Release locks after successful booking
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

    