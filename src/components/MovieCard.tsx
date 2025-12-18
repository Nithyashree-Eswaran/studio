import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, Clock } from 'lucide-react';
import type { Movie } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from './ui/badge';

interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  const placeholder = PlaceHolderImages.find((p) => p.id === movie.posterImageId);

  return (
    <Card className="flex h-full flex-col overflow-hidden transition-all hover:shadow-xl">
      <CardHeader className="p-0">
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
      </CardHeader>
      <CardContent className="flex-grow p-4">
        <CardTitle className="mb-2 line-clamp-1 text-lg">{movie.title}</CardTitle>
        <div className="flex items-center justify-between text-sm text-muted-foreground">
            <Badge variant="outline">{movie.genre}</Badge>
            <div className="flex items-center gap-1">
                <Star className="h-4 w-4 text-yellow-400" />
                <span>{movie.rating}/10</span>
            </div>
            <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{movie.duration} min</span>
            </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild className="w-full">
          <Link href={`/movie/${movie.id}`}>Book Now</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
