"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { cities } from '@/lib/data';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin } from 'lucide-react';
import Link from 'next/link';
import AppLayout from '@/components/layout/AppLayout';

export default function CitySelectPage() {
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace('/');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return (
      <AppLayout>
        <div className="container text-center py-20">
          <p>Redirecting to login...</p>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="container max-w-4xl py-12">
        <h1 className="mb-2 text-3xl font-bold tracking-tight">Welcome!</h1>
        <h2 className="mb-8 text-xl text-muted-foreground">Select your city to continue</h2>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {cities.map((city) => (
            <Link href={`/movies/${city.id}`} key={city.id}>
              <Card className="transform transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-primary">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-lg font-medium">{city.name}</CardTitle>
                  <MapPin className="h-5 w-5 text-muted-foreground" />
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
