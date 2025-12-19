import { movies, cities, shows, theaters } from '@/lib/data';
import { notFound } from 'next/navigation';
import { MovieExplorer } from '@/components/MovieExplorer';
import { AppHeader } from '@/components/AppHeader';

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
  const theatersInCity = theaters.filter((t) => t.cityId === city.id);
  const theaterIdsInCity = theatersInCity.map(t => t.id);
  const movieIdsInCity = [...new Set(shows.filter(s => theaterIdsInCity.includes(s.theaterId)).map(s => s.movieId))];
  const moviesInCity = movies.filter(m => movieIdsInCity.includes(m.id));

  return (
    <>
      <AppHeader city={city} />
      <div className="container max-w-7xl py-12">
        <div className="mb-8 animate-fade-in-bottom opacity-0">
          <p className="text-muted-foreground">Ready for your next show?</p>
          <h1 className="mb-2 text-3xl font-bold tracking-tight">Now Showing in <span className="text-primary">{city.name}</span></h1>
        </div>
        
        <MovieExplorer 
          movies={moviesInCity}
          theaters={theatersInCity}
        />
      </div>
    </>
  );
}
