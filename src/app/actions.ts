"use server";

import { lockSeat, releaseSeat, confirmBooking } from '@/lib/booking';
import { revalidatePath } from 'next/cache';

export async function attemptToLockSeat(showId: string, seatId: string, userId: string) {
  const result = await lockSeat(showId, seatId, userId);
  revalidatePath(`/book/${showId}`);
  return result;
}

export async function attemptToReleaseSeat(showId: string, seatId: string, userId: string) {
  const result = await releaseSeat(showId, seatId, userId);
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
    for (const seatId of seatIds) {
      await releaseSeat(showId, seatId, userId);
    }
    revalidatePath(`/book/${showId}`);
    return { success: false, error: 'Payment failed. Seats have been released.' };
  }

  const result = await confirmBooking(showId, seatIds, userId);

  if (!result.success) {
    // If booking confirmation failed for any reason (e.g., lock expired), release any remaining locks.
    for (const seatId of seatIds) {
      await releaseSeat(showId, seatId, userId);
    }
    revalidatePath(`/book/${showId}`);
    return { success: false, error: result.error };
  }

  revalidatePath(`/confirmation/${result.booking?.id}`);
  revalidatePath(`/book/${showId}`);
  return result;
}
