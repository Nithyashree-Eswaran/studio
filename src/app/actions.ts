
"use server";

import { lockSeat, releaseSeat, confirmBooking } from '@/lib/booking';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function attemptToLockSeat(showId: string, seatId: string, userId: string) {
  const result = await lockSeat(showId, seatId, userId);
  // Revalidate the path to show the new lock status
  revalidatePath(`/book/${showId}`);
  return result;
}

export async function attemptToReleaseSeat(showId: string, seatId: string, userId: string) {
  const result = await releaseSeat(showId, seatId, userId);
  // Revalidate the path to show the seat is available again
  revalidatePath(`/book/${showId}`);
  return result;
}

export async function processPaymentAndBook(
  showId: string,
  seatIds: string[],
  userId: string,
  paymentSuccess: boolean
) {
  if (!paymentSuccess) {
    // If payment fails, release the locked seats
    for (const seatId of seatIds) {
      await releaseSeat(showId, seatId, userId);
    }
    // Revalidate to show the seats are available again
    revalidatePath(`/book/${showId}`);
    return { success: false, error: 'Payment failed. Seats have been released.' };
  }

  // Attempt to confirm the booking
  const result = await confirmBooking(showId, seatIds, userId);

  // Revalidate the booking page regardless of success or failure to get fresh seat data
  revalidatePath(`/book/${showId}`);

  if (!result.success) {
    // If booking failed (e.g., lock expired), the seats are already released by `confirmBooking`.
    // We just return the error.
    return { success: false, error: result.error };
  }
  
  // On successful booking, we don't return anything, we redirect.
  // The revalidation for the confirmation page will be handled by the redirect.
  if (result.booking?.id) {
    redirect(`/confirmation/${result.booking.id}`);
  }

  // Fallback in case redirect doesn't work as expected in this async flow.
  return result;
}
