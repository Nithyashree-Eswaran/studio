import { movies, theaters, shows } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import AppLayout from '@/components/layout/AppLayout';

export function generateStaticParams() {
  return movies.map((movie) => ({
    movieId: movie.id,
  }));
}

export default function MovieDetailPage({ params }: { params: { movieId: string } }) {
  const movie = movies.find((m) => m.id === params.movieId);

  if (!movie) {
    notFound();
  }

  const placeholder = PlaceHolderImages.find((p) => p.id === movie.posterImageId);

  // Group shows by theater
  const showsForMovie = shows.filter((s) => s.movieId === movie.id);
  const theatersWithShows = theaters.filter((t) => showsForMovie.some((s) => s.theaterId === t.id));

  const showsByTheater = theatersWithShows.map(theater => ({
    ...theater,
    shows: showsForMovie.filter(show => show.theaterId === theater.id).sort((a, b) => a.time.localeCompare(b.time)),
  }));

  return (
    <AppLayout>
      <div className="container max-w-5xl py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            <Card className="overflow-hidden sticky top-24">
              <div className="relative aspect-[2/3] w-full">
                {placeholder && (
                  <Image
                    src={placeholder.imageUrl}
                    alt={movie.title}
                    fill
                    className="object-cover"
                    data-ai-hint={placeholder.imageHint}
                  />
                )}
              </div>
            </Card>
          </div>
          <div className="md:col-span-2">
            <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">{movie.title}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-400" />
                <span className="font-semibold">{movie.rating}/10</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-muted-foreground" />
                <span className="text-muted-foreground">{movie.duration} min</span>
              </div>
              {movie.genres.map(genre => <Badge key={genre} variant="secondary">{genre}</Badge>)}
            </div>
            <p className="mt-6 text-muted-foreground">{movie.description}</p>
            
            <div className="mt-10 space-y-8">
              <h2 className="text-2xl font-bold">Theaters & Showtimes</h2>
              {showsByTheater.length > 0 ? (
                  showsByTheater.map(theater => (
                  <Card key={theater.id}>
                      <CardHeader>
                          <CardTitle>{theater.name}</CardTitle>
                          <p className="text-sm text-muted-foreground">{theater.address}</p>
                      </CardHeader>
                      <CardContent>
                          <div className="flex flex-wrap gap-2">
                              {theater.shows.map(show => (
                                  <Button asChild key={show.id} variant="outline">
                                      <Link href={`/book/${show.id}`}>{show.time}</Link>
                                  </Button>
                              ))}
                          </div>
                      </CardContent>
                  </Card>
              ))
              ) : (
                  <p className="text-muted-foreground">No shows available for this movie yet.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
