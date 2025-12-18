import { getShowDetails } from '@/lib/booking';
import { notFound } from 'next/navigation';
import { SeatSelection } from '@/components/SeatSelection';
import AppLayout from '@/components/layout/AppLayout';

export default async function BookPage({ params }: { params: { showId: string } }) {
  const data = await getShowDetails(params.showId);

  if (!data || !data.show || !data.movie || !data.theater) {
    notFound();
  }

  const { show, movie, theater } = data;

  return (
    <AppLayout>
      <div className="container max-w-7xl py-12">
        <SeatSelection initialShow={show} movie={movie} theater={theater} />
      </div>
    </AppLayout>
  );
}
