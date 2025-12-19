import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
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
    <Card className="group flex h-full flex-col overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-primary/10 bg-card border-transparent">
        <Link href={`/movie/${movie.id}`} className="block w-full h-full">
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
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-black/0 transition-all opacity-50 group-hover:opacity-100"></div>
                <div className="absolute bottom-0 left-0 p-3 w-full">
                    <Badge variant="default" className="bg-primary/80 backdrop-blur-sm">
                        <Star className="h-3 w-3 mr-1" />
                        {movie.rating}/10
                    </Badge>
                </div>
            </div>
            <CardContent className="p-3">
                <h3 className="mb-1 font-semibold line-clamp-1">{movie.title}</h3>
                <div className="text-sm text-muted-foreground line-clamp-1">
                    {movie.genres.join(', ')}
                </div>
            </CardContent>
        </Link>
    </Card>
  );
}
