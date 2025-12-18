import { movies, cities, shows, theaters } from '@/lib/data';
import { notFound } from 'next/navigation';
import { MovieExplorer } from '@/components/MovieExplorer';
import AppLayout from '@/components/layout/AppLayout';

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
    <AppLayout>
      <div className="container max-w-7xl py-12">
        <h1 className="mb-2 text-3xl font-bold tracking-tight">Now Showing in <span className="text-primary">{city.name}</span></h1>
        <p className="mb-8 text-muted-foreground">Explore the best movies and theaters in town</p>
        
        <MovieExplorer 
          movies={moviesInCity}
          theaters={theatersInCity}
        />
      </div>
    </AppLayout>
  );
}
