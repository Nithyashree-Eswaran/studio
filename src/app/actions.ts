"use server";

import { lockSeat, releaseSeat, confirmBooking } from '@/lib/booking';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function attemptToLockSeat(showId: string, seatId: string, userId: string) {
  const result = await lockSeat(showId, seatId, userId);
  if (result.success) {
    revalidatePath(`/book/${showId}`);
  }
  return result;
}

export async function attemptToReleaseSeat(showId: string, seatId: string, userId: string) {
  const result = await releaseSeat(showId, seatId, userId);
  if (result.success) {
    revalidatePath(`/book/${showId}`);
  }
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
  
  // On success, redirect to the confirmation page. The `redirect` function must be called, not returned.
  // The booking confirmation page will be revalidated to ensure it shows the correct data.
  revalidatePath(`/book/${showId}`);
  redirect(`/confirmation/${result.booking?.id}`);
}
