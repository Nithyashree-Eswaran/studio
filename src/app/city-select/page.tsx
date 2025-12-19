import { cities } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { MapPin, Search, LocateFixed } from 'lucide-react';
import Link from 'next/link';
import { JaemiTymLogo } from '@/components/icons/JaemiTymLogo';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function CitySelectPage() {

  return (
    <div className="container max-w-4xl py-12">
        <div className="mb-10 flex flex-col items-center text-center">
            <JaemiTymLogo className="h-14 w-14 mb-3" />
            <h1 className="mb-2 text-3xl font-bold tracking-tight">Choose Your City</h1>
            <h2 className="text-lg text-muted-foreground">See movies playing near you</h2>
        </div>
        
        <div className="mb-8 flex max-w-lg mx-auto flex-col sm:flex-row gap-3">
            <div className="relative flex-grow">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Search your city..." className="pl-10" />
            </div>
            <Button variant="outline">
                <LocateFixed className="mr-2" />
                Use my current location
            </Button>
        </div>


      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {cities.map((city) => (
          <Link href={`/movies/${city.id}`} key={city.id}>
            <Card className="group transform overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-primary hover:shadow-primary/20">
              <CardContent className="p-0">
                  <div className="h-24 w-full bg-muted flex items-center justify-center">
                      <MapPin className="h-10 w-10 text-muted-foreground transition-all group-hover:text-primary group-hover:scale-110" />
                  </div>
                   <div className="p-4 border-t">
                     <h3 className="text-lg font-semibold text-center">{city.name}</h3>
                  </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
