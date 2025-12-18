
"use client";

import { useState, useTransition, useEffect } from 'react';
import type { Movie, Show, Theater, Seat } from '@/lib/types';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Info, X, Check, Ticket, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { attemptToLockSeat, attemptToReleaseSeat, processPaymentAndBook } from '@/app/actions';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { MoonIcon } from './icons/MoonIcon';
import { Badge } from './ui/badge';

type SeatSelectionProps = {
  initialShow: Show;
  movie: Movie;
  theater: Theater;
};

// A mock user ID. In a real app, this would come from an auth context.
const MOCK_USER_ID = "user-123";
const SEAT_PRICE = 150;

export function SeatSelection({ initialShow, movie, theater }: SeatSelectionProps) {
  const { toast } = useToast();
  const [show, setShow] = useState(initialShow);
  const [selectedSeats, setSelectedSeats] = useState<Seat[]>([]);
  const [isPending, startTransition] = useTransition();
  const [paymentChoice, setPaymentChoice] = useState('success');
  const [bookingError, setBookingError] = useState<string | null>(null);

  // This effect ensures that if the server component passes updated `initialShow` data
  // (e.g., after a revalidation), our client component's state is synchronized.
  useEffect(() => {
    setShow(initialShow);
  }, [initialShow]);


  const handleSeatClick = (seat: Seat) => {
    if (seat.isGap) return;

    const isCurrentlySelected = selectedSeats.some(s => s.id === seat.id);

    // Prevent clicking on already booked seats or seats locked by others
    if (seat.status === 'booked' || (seat.status === 'locked' && !isCurrentlySelected)) {
      toast({
          variant: 'destructive',
          title: 'Seat Unavailable',
          description: `This seat is already ${seat.status}.`,
      });
      return;
    }

    startTransition(async () => {
      if (isCurrentlySelected) {
        // Deselecting a seat
        const result = await attemptToReleaseSeat(show.id, seat.id, MOCK_USER_ID);
        if (result.success) {
          setSelectedSeats(prev => prev.filter(s => s.id !== seat.id));
          // The UI will update automatically on the next re-render due to revalidatePath
        } else {
           toast({
            variant: 'destructive',
            title: 'Error Releasing Seat',
            description: 'Could not release the seat. Please refresh.',
          });
        }
      } else {
        // Selecting a new seat
        if (selectedSeats.length >= 10) {
            toast({
                variant: 'destructive',
                title: 'Seat Limit Reached',
                description: 'You can select a maximum of 10 seats per transaction.',
            });
            return;
        }
        const result = await attemptToLockSeat(show.id, seat.id, MOCK_USER_ID);
        if (result.success) {
          setSelectedSeats(prev => [...prev, { ...seat, status: 'selected' }]);
           // The UI will update automatically on the next re-render due to revalidatePath
        } else {
          toast({
            variant: 'destructive',
            title: 'Seat Unavailable',
            description: result.error || 'This seat could not be locked.',
          });
        }
      }
    });
  };

  const handleBooking = () => {
    if (selectedSeats.length === 0) return;

    startTransition(async () => {
        setBookingError(null);
        const seatIds = selectedSeats.map(s => s.id);
        const paymentSuccess = paymentChoice === 'success';

        try {
            const result = await processPaymentAndBook(show.id, seatIds, MOCK_USER_ID, paymentSuccess);
            // The action now handles redirection on success.
            // If it returns, it means there was an error or payment failure.
            if (result && !result.success) {
                setBookingError(result.error || 'An unknown error occurred.');
                setSelectedSeats([]); // Clear selection on failure
            }
        } catch (error) {
            // This will catch unexpected server errors from the action
            setBookingError('An unexpected error occurred during booking. Please try again.');
            setSelectedSeats([]);
        }
    });
  };
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Select Your Seats</CardTitle>
            <CardDescription>The screen is at the front. Select up to 10 seats.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <div className="w-full max-w-xl h-2 mb-8 bg-foreground rounded-full shadow-[0_0_15px] shadow-primary/50"></div>
            <div className="space-y-2">
              {show.seats.map((row, rowIndex) => (
                <div key={rowIndex} className="flex items-center gap-1.5 sm:gap-2">
                  <div className="w-4 text-sm font-bold text-muted-foreground">{row[0].row}</div>
                  {row.map(seat => {
                    const isSelectedByCurrentUser = selectedSeats.some(s => s.id === seat.id);
                    if (seat.isGap) {
                        return <div key={seat.id} className="w-4 h-6 sm:w-6 sm:h-6" />;
                    }
                    return (
                        <MoonIcon
                            key={seat.id}
                            status={isSelectedByCurrentUser ? 'selected' : seat.status}
                            onClick={() => handleSeatClick({ ...seat, status: isSelectedByCurrentUser ? 'selected' : seat.status })}
                        />
                    );
                  })}
                </div>
              ))}
            </div>
            <div className="flex justify-center flex-wrap gap-x-6 gap-y-2 mt-8 text-sm">
                <div className="flex items-center gap-2"><MoonIcon status="available" className="w-5 h-5"/> Available</div>
                <div className="flex items-center gap-2"><MoonIcon status="selected" className="w-5 h-5"/> Selected</div>
                <div className="flex items-center gap-2"><MoonIcon status="locked" className="w-5 h-5"/> Locked</div>
                <div className="flex items-center gap-2"><MoonIcon status="booked" className="w-5 h-5"/> Booked</div>
            </div>
          </CardContent>
        </Card>
      </div>
      <div>
        <Card className="sticky top-24">
          <CardHeader>
            <CardTitle className="line-clamp-1">{movie.title}</CardTitle>
            <CardDescription>{theater.name}</CardDescription>
            <CardDescription>{show.date} at {show.time}</CardDescription>
          </CardHeader>
          <CardContent>
            {selectedSeats.length > 0 ? (
              <>
                <div className="flex justify-between items-baseline mb-2">
                    <h4 className="font-semibold">Selected Seats</h4>
                    <span className="text-xs text-muted-foreground">{selectedSeats.length} / 10</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedSeats.map(seat => (
                    <Badge key={seat.id} variant="secondary">{seat.row}{seat.number}</Badge>
                  ))}
                </div>
                <div className="border-t pt-4">
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>₹{selectedSeats.length * SEAT_PRICE}</span>
                  </div>
                </div>

                <div className="mt-6">
                    <h4 className="font-semibold mb-3">Mock Payment</h4>
                    <RadioGroup defaultValue="success" onValueChange={setPaymentChoice}>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="success" id="success" />
                            <Label htmlFor="success" className="flex items-center gap-2"><Check className="text-green-500"/>Payment Success</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="fail" id="fail" />
                            <Label htmlFor="fail" className="flex items-center gap-2"><X className="text-red-500"/>Payment Failure</Label>
                        </div>
                    </RadioGroup>
                </div>
              </>
            ) : (
                <Alert>
                    <Info className="h-4 w-4" />
                    <AlertTitle>No Seats Selected</AlertTitle>
                    <AlertDescription>
                        Please select one or more seats to proceed with your booking.
                    </AlertDescription>
                </Alert>
            )}

            {bookingError && (
                <Alert variant="destructive" className="mt-4">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Booking Failed</AlertTitle>
                    <AlertDescription>
                        {bookingError}
                    </AlertDescription>
                </Alert>
            )}
          </CardContent>
          <CardFooter>
            <Button 
                className="w-full" 
                disabled={selectedSeats.length === 0 || isPending}
                onClick={handleBooking}
            >
                {isPending ? 'Processing...' : (
                    <>
                        <Ticket className="mr-2 h-4 w-4"/>
                        Book Tickets
                    </>
                )}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
