import { movies, cities, shows, theaters } from '@/lib/data';
import { MovieCard } from '@/components/MovieCard';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return cities.map((city) => ({
    city: city.id,
  }));
}

export default function MoviesPage({ params }: { params: { city: string } }) {
  const city = cities.find((c) => c.id === params.city);

  if (!city) {
    notFound();
  }

  // Find movies that have shows in the selected city
  const theatersInCity = theaters.filter((t) => t.cityId === city.id).map(t => t.id);
  const movieIdsInCity = [...new Set(shows.filter(s => theatersInCity.includes(s.theaterId)).map(s => s.movieId))];
  const moviesInCity = movies.filter(m => movieIdsInCity.includes(m.id));

  return (
    <div className="container max-w-7xl py-12">
      <h1 className="mb-2 text-3xl font-bold tracking-tight">Now Showing in <span className="text-primary">{city.name}</span></h1>
      <p className="mb-8 text-muted-foreground">Explore the best movies in town</p>
      
      {moviesInCity.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {moviesInCity.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
            <h2 className="text-2xl font-semibold">No movies available</h2>
            <p className="text-muted-foreground">Check back later for more movies in {city.name}.</p>
        </div>
      )}
    </div>
  );
}
