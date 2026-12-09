import { VenueDetail } from '@/components/venue-detail';

export default async function VenuePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <VenueDetail id={id}/>;
}