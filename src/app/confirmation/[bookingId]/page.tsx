import { getBookingDetails } from '@/lib/booking';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, Film, VenetianMask, Calendar, Clock, Armchair } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { JaemiTymLogo } from '@/components/icons/JaemiTymLogo';

export default async function ConfirmationPage({ params }: { params: { bookingId: string } }) {
  const booking = await getBookingDetails(params.bookingId);

  if (!booking) {
    notFound();
  }

  return (
      <div className="container flex items-center justify-center min-h-screen py-12">
        <Card className="w-full max-w-2xl relative overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-full animate-fade-in opacity-0 [--animation-delay:500ms]" style={{
            background: 'radial-gradient(circle at 50% 0%, hsl(var(--primary) / 0.15), transparent 60%)'
         }}></div>

          <CardHeader className="items-center text-center relative z-10">
            <div className="animate-scale-in-fade opacity-0 [--animation-delay:200ms]">
                <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
            </div>
            <div className="animate-fade-in-bottom opacity-0 [--animation-delay:400ms]">
                <CardTitle className="text-3xl">Booking Confirmed! 🎉</CardTitle>
                <CardDescription>Your JaemiTym is set. Enjoy the show!</CardDescription>
                 <p className="text-sm text-muted-foreground pt-2">Booking ID: {booking.id}</p>
            </div>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2 relative z-10 animate-fade-in opacity-0 [--animation-delay:600ms]">
              <div className="space-y-4">
                  <div className="flex items-start gap-3">
                      <Film className="h-5 w-5 mt-1 text-primary"/>
                      <div>
                          <h4 className="font-semibold">Movie</h4>
                          <p className="text-muted-foreground">{booking.movieTitle}</p>
                      </div>
                  </div>
                   <div className="flex items-start gap-3">
                      <VenetianMask className="h-5 w-5 mt-1 text-primary"/>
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
          <CardFooter className="flex-col gap-4 relative z-10 animate-fade-in opacity-0 [--animation-delay:800ms]">
            <p className="text-xs text-muted-foreground">A confirmation has been sent to your email (if this was a real app!).</p>
            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                <Button asChild className="w-full sm:w-auto">
                <Link href="/city-select">Book Another Show</Link>
                </Button>
                <Button asChild variant="outline" className="w-full sm:w-auto">
                <Link href="#">View Ticket</Link>
                </Button>
            </div>
            <JaemiTymLogo className="h-6 w-6 mt-4 text-muted-foreground" />
          </CardFooter>
        </Card>
      </div>
  );
}
