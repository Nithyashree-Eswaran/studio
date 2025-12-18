import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star } from 'lucide-react';
import type { Movie } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from './ui/badge';

interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  const placeholder = PlaceHolderImages.find((p) => p.id === movie.posterImageId);

  return (
    <Card className="flex h-full flex-col overflow-hidden transition-all hover:shadow-xl bg-card border-transparent hover:border-primary">
      <div className="relative aspect-[2/3] w-full">
        <Link href={`/movie/${movie.id}`} className="block w-full h-full">
          {placeholder && (
            <Image
              src={placeholder.imageUrl}
              alt={movie.title}
              fill
              className="object-cover"
              data-ai-hint={placeholder.imageHint}
            />
          )}
        </Link>
      </div>
      <CardContent className="flex-grow p-3">
        <h3 className="mb-2 font-semibold line-clamp-1">{movie.title}</h3>
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 text-yellow-400" />
            <span>{movie.rating}/10</span>
          </div>
          <Badge variant="outline">{movie.genres[0]}</Badge>
        </div>
      </CardContent>
      <CardFooter className="p-3 pt-0">
        <Button asChild className="w-full" variant="secondary">
          <Link href={`/movie/${movie.id}`}>Book Now</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
