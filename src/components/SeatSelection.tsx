"use client";

import { useState, useTransition, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import type { Movie, Show, Theater, Seat } from '@/lib/types';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Info, Armchair, X, Check, Ticket, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { attemptToLockSeat, attemptToReleaseSeat, processPaymentAndBook } from '@/app/actions';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';

type SeatSelectionProps = {
  initialShow: Show;
  movie: Movie;
  theater: Theater;
};

const SEAT_PRICE = 150;

export function SeatSelection({ initialShow, movie, theater }: SeatSelectionProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const [show, setShow] = useState(initialShow);
  const [selectedSeats, setSelectedSeats] = useState<Seat[]>([]);
  const [isPending, startTransition] = useTransition();
  const [paymentChoice, setPaymentChoice] = useState('success');
  const [bookingError, setBookingError] = useState<string | null>(null);

  const handleSeatClick = (seat: Seat) => {
    if (!user) return;
    if (seat.status === 'booked' || (seat.status === 'locked' && !selectedSeats.some(s => s.id === seat.id))) {
      return;
    }

    startTransition(async () => {
      const isCurrentlySelected = selectedSeats.some(s => s.id === seat.id);
      if (isCurrentlySelected) {
        // Deselecting seat
        const result = await attemptToReleaseSeat(show.id, seat.id, user.id);
        if (result.success) {
          setSelectedSeats(prev => prev.filter(s => s.id !== seat.id));
          updateSeatStatus(seat.id, 'available');
        }
      } else {
        // Selecting seat
        const result = await attemptToLockSeat(show.id, seat.id, user.id);
        if (result.success) {
          setSelectedSeats(prev => [...prev, seat]);
          updateSeatStatus(seat.id, 'selected');
        } else {
          toast({
            variant: 'destructive',
            title: 'Seat Unavailable',
            description: result.error,
          });
          updateSeatStatus(seat.id, 'locked');
        }
      }
    });
  };

  const updateSeatStatus = (seatId: string, status: Seat['status']) => {
    setShow(prevShow => {
      const newSeats = prevShow.seats.map(row => 
        row.map(seat => seat.id === seatId ? { ...seat, status } : seat)
      );
      return { ...prevShow, seats: newSeats };
    });
  };

  const handleBooking = () => {
    if (!user || selectedSeats.length === 0) return;

    startTransition(async () => {
        setBookingError(null);
        const seatIds = selectedSeats.map(s => s.id);
        const paymentSuccess = paymentChoice === 'success';

        try {
            const result = await processPaymentAndBook(show.id, seatIds, user.id, paymentSuccess);
            if (result && !result.success) {
                setBookingError(result.error || 'An unknown error occurred.');
                setSelectedSeats([]);
            }
            // On success, server action redirects, so no client-side change is needed.
        } catch (error) {
            setBookingError('An unexpected error occurred during booking.');
            setSelectedSeats([]);
        }
    });
  };
  
  const getSeatClass = (status: Seat['status']) => {
    const isSelected = status === 'selected';
    const isLocked = status === 'locked';
    const isBooked = status === 'booked';
    return cn(
      'cursor-pointer transition-colors',
      isSelected && 'text-primary',
      isLocked && 'text-yellow-500 cursor-not-allowed',
      isBooked && 'text-muted-foreground/50 cursor-not-allowed',
      !isBooked && !isLocked && 'hover:text-primary/80'
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Select Your Seats</CardTitle>
            <CardDescription>Screen is this way</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <div className="w-full h-2 mb-8 bg-foreground rounded-full"></div>
            <div className="space-y-2">
              {show.seats.map((row, rowIndex) => (
                <div key={rowIndex} className="flex items-center gap-2">
                  <div className="w-4 text-sm font-bold text-muted-foreground">{row[0].row}</div>
                  {row.map(seat => (
                    <Armchair
                      key={seat.id}
                      className={getSeatClass(seat.status)}
                      onClick={() => handleSeatClick(seat)}
                    />
                  ))}
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-6 mt-8 text-sm">
                <div className="flex items-center gap-2"><Armchair className="text-foreground" /> Available</div>
                <div className="flex items-center gap-2"><Armchair className="text-primary" /> Selected</div>
                <div className="flex items-center gap-2"><Armchair className="text-yellow-500" /> Locked</div>
                <div className="flex items-center gap-2"><Armchair className="text-muted-foreground/50" /> Booked</div>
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
                <h4 className="font-semibold mb-2">Selected Seats</h4>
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
