'use client';

import { useEffect, useState } from 'react';
import { AppHeader } from "@/components/AppHeader";
import { getBookingsForUser } from "@/lib/booking";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Armchair, Calendar, Clock, Clapperboard } from "lucide-react";
import type { Booking, User } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

export default function MyBookingsPage() {
  const [userBookings, setUserBookings] = useState<Booking[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('jaemiTymUser');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      getBookingsForUser(parsedUser.id).then(bookings => {
        setUserBookings(bookings);
        setLoading(false);
      });
    } else {
      setLoading(false);
    }
  }, []);
  
  return (
    <>
      <AppHeader />
      <div className="container max-w-4xl py-12">
        <div className="mb-8 animate-fade-in-bottom opacity-0">
          <h1 className="text-3xl font-bold tracking-tight">My Bookings</h1>
          <p className="text-muted-foreground">Here are all the movies you've booked on JaemiTym.</p>
        </div>
        
        {loading ? (
          <div className="space-y-6">
            <Skeleton className="h-48 w-full rounded-lg" />
            <Skeleton className="h-48 w-full rounded-lg" />
          </div>
        ) : userBookings.length > 0 ? (
          <div className="space-y-6">
            {userBookings.map((booking, index) => {
              const placeholder = PlaceHolderImages.find(p => p.id === booking.posterImageId);
              return (
                <Card key={booking.id} className="overflow-hidden animate-fade-in-bottom opacity-0" style={{ animationDelay: `${index * 150}ms`}}>
                  <div className="grid grid-cols-1 md:grid-cols-3">
                    <div className="relative h-48 md:h-auto">
                      {placeholder && (
                        <Image
                          src={placeholder.imageUrl}
                          alt={booking.movieTitle}
                          fill
                          className="object-cover"
                          data-ai-hint={placeholder.imageHint}
                        />
                      )}
                    </div>
                    <div className="md:col-span-2">
                        <CardContent className="p-6 space-y-4">
                            <h2 className="text-2xl font-bold">{booking.movieTitle}</h2>
                            <p className="text-sm text-muted-foreground">{booking.theaterName}</p>
                            <Separator/>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-primary" />
                                    <span>{new Date(booking.bookingTime).toLocaleDateString()}</span>
                                </div>
                                 <div className="flex items-center gap-2">
                                    <Clock className="w-4 h-4 text-primary" />
                                    <span>{booking.showTime}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Armchair className="w-4 h-4 text-primary" />
                                    <span>{booking.seatNumbers.join(', ')}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="font-semibold">ID:</span>
                                    <span>{booking.id}</span>
                                </div>
                            </div>
                            <Button variant="outline" className="mt-4">View Ticket</Button>
                        </CardContent>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20 border-2 border-dashed rounded-lg animate-fade-in">
              <Clapperboard className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
              <h2 className="text-2xl font-semibold">No bookings yet 🎬</h2>
              <p className="text-muted-foreground mb-6">Time to watch something amazing!</p>
              <Button asChild>
                  <Link href="/city-select">Browse Movies</Link>
              </Button>
          </div>
        )}
      </div>
    </>
  );
}
