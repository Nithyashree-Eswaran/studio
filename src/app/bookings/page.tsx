
import AppLayout from '@/components/layout/AppLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Ticket } from 'lucide-react';

export default function BookingsPage() {
  return (
    <AppLayout>
      <div className="container max-w-4xl py-12">
        <h1 className="mb-8 text-3xl font-bold tracking-tight">My Bookings</h1>
        <Card>
          <CardHeader>
            <CardTitle>No Bookings Yet</CardTitle>
            <CardDescription>Your booked tickets will appear here.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center text-center py-20">
            <Ticket className="h-24 w-24 text-muted-foreground/30 mb-4" />
            <p className="text-muted-foreground">You haven't booked any tickets yet.</p>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
