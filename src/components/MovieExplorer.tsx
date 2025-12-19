"use client";

import { useState, useMemo } from 'react';
import type { Movie, Theater } from '@/lib/types';
import { movieCategories, genres as allGenres } from '@/lib/data';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { MovieCard } from '@/components/MovieCard';
import { Search, Clapperboard, VenetianMask } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

type MovieExplorerProps = {
  movies: Movie[];
  theaters: Theater[];
}

export function MovieExplorer({ movies, theaters }: MovieExplorerProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedGenre, setSelectedGenre] = useState('all');

  const availableCategories = useMemo(() => {
    const categoryIds = new Set(movies.map(movie => movie.categoryId));
    return movieCategories.filter(cat => categoryIds.has(cat.id));
  }, [movies]);

  const filteredMovies = useMemo(() => {
    return movies.filter(movie => {
      const matchesCategory = activeCategory === 'all' || movie.categoryId === activeCategory;
      const matchesGenre = selectedGenre === 'all' || movie.genres.includes(selectedGenre);
      const matchesSearch = searchTerm === '' || movie.title.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesGenre && matchesSearch;
    });
  }, [movies, searchTerm, activeCategory, selectedGenre]);
  
  const filteredTheaters = useMemo(() => {
    return theaters.filter(theater => 
        theater.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [theaters, searchTerm]);

  const moviesByCategory = useMemo(() => {
    if (activeCategory !== 'all' || selectedGenre !== 'all' || searchTerm) {
      return [{
        id: 'filtered',
        name: 'Filtered Results',
        movies: filteredMovies
      }];
    }
    
    return availableCategories.map(category => ({
      ...category,
      movies: movies.filter(movie => movie.categoryId === category.id)
    })).filter(category => category.movies.length > 0);

  }, [filteredMovies, availableCategories, movies, activeCategory, selectedGenre, searchTerm]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
                type="text"
                placeholder="Search for movies or theaters..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
        <Select value={selectedGenre} onValueChange={setSelectedGenre}>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder="Select a genre" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Genres</SelectItem>
            {allGenres.map(genre => (
                <SelectItem key={genre} value={genre}>{genre}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
      {searchTerm === '' && (
        <div className="flex flex-wrap items-center gap-2">
            <Button
                variant={activeCategory === 'all' ? 'default' : 'outline'}
                onClick={() => setActiveCategory('all')}
            >
                All
            </Button>
            {availableCategories.map(category => (
                <Button
                    key={category.id}
                    variant={activeCategory === category.id ? 'default' : 'outline'}
                    onClick={() => setActiveCategory(category.id)}
                >
                    {category.name}
                </Button>
            ))}
        </div>
      )}

      {searchTerm !== '' ? (
        <>
            {filteredMovies.length > 0 && (
                <div className="space-y-6">
                    <h2 className="text-2xl font-bold flex items-center gap-3"><Clapperboard /> Movies</h2>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                        {filteredMovies.map(movie => <MovieCard key={movie.id} movie={movie} />)}
                    </div>
                </div>
            )}
             {filteredTheaters.length > 0 && (
                <div className="space-y-6">
                    <h2 className="text-2xl font-bold flex items-center gap-3"><VenetianMask /> Theaters</h2>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredTheaters.map(theater => (
                            <div key={theater.id} className="p-4 border rounded-lg bg-card hover:border-primary transition-colors">
                                <h3 className="font-semibold">{theater.name}</h3>
                                <p className="text-sm text-muted-foreground">{theater.address}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}
            {filteredMovies.length === 0 && filteredTheaters.length === 0 && (
                <div className="text-center py-20">
                    <h2 className="text-2xl font-semibold">No results found for "{searchTerm}" 🎭</h2>
                    <p className="text-muted-foreground">Try a different search term.</p>
                </div>
            )}
        </>
      ) : moviesByCategory.map(category => (
        <div key={category.id} className="space-y-6">
          <h2 className="text-2xl font-bold">{category.name}</h2>
          {category.movies.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {category.movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          ) : (
             <div className="text-center py-10">
                <p className="text-muted-foreground">No movies found in this category for the selected filters 🎭</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
