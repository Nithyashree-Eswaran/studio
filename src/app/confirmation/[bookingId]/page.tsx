import { getBookingDetails } from '@/lib/booking';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, Film, Popcorn, Calendar, Clock, Armchair } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import AppLayout from '@/components/layout/AppLayout';

export default async function ConfirmationPage({ params }: { params: { bookingId: string } }) {
  const booking = await getBookingDetails(params.bookingId);

  if (!booking) {
    notFound();
  }

  return (
    <AppLayout>
      <div className="container flex items-center justify-center py-12">
        <Card className="w-full max-w-2xl">
          <CardHeader className="items-center text-center">
            <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
            <CardTitle className="text-3xl">Booking Confirmed!</CardTitle>
            <CardDescription>Your tickets are booked. Enjoy the show!</CardDescription>
            <p className="text-sm text-muted-foreground pt-2">Booking ID: {booking.id}</p>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-4">
                  <div className="flex items-start gap-3">
                      <Film className="h-5 w-5 mt-1 text-primary"/>
                      <div>
                          <h4 className="font-semibold">Movie</h4>
                          <p className="text-muted-foreground">{booking.movieTitle}</p>
                      </div>
                  </div>
                   <div className="flex items-start gap-3">
                      <Popcorn className="h-5 w-5 mt-1 text-primary"/>
                      <div>
                          <h4 className="font-semibold">Theater</h4>
                          <p className="text-muted-foreground">{booking.theaterName}</p>
                      </div>
                  </div>
              </div>
              <div className="space-y-4">
                  <div className="flex items-start gap-3">
                      <Calendar className="h-5 w-5 mt-1 text-primary"/>
                      <div>
                          <h4 className="font-semibold">Showtime</h4>
                          <p className="text-muted-foreground">{booking.showTime}</p>
                      </div>
                  </div>
                  <div className="flex items-start gap-3">
                      <Armchair className="h-5 w-5 mt-1 text-primary"/>
                      <div>
                          <h4 className="font-semibold">Seats</h4>
                          <div className="flex flex-wrap gap-2 mt-1">
                              {booking.seatNumbers.map(seat => (
                                  <Badge key={seat} variant="default">{seat}</Badge>
                              ))}
                          </div>
                      </div>
                  </div>
              </div>
          </CardContent>
          <CardFooter className="flex-col gap-4">
            <p className="text-xs text-muted-foreground">A confirmation has been sent to your email.</p>
            <Button asChild className="w-full sm:w-auto">
              <Link href="/city-select">Book Another Ticket</Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </AppLayout>
  );
}
