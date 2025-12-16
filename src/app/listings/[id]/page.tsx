import { getCurrentUser } from '@/app/actions/getCurrentUser';
import { getListingById } from '@/app/actions/getListingById';
import { getReservations } from '@/app/actions/getReservations';
import { EmptyPage } from '@/components/empty-page';
import { ListingClient } from './ListingClient';

export default async function ListingPage(props: any) {
  const params = await props.params;
  const listing = await getListingById({ id: params.id });
  const reservations = await getReservations({ listingId: params.id });
  const currentUser = await getCurrentUser();

  if (!listing) {
    return <EmptyPage />;
  }

  return (
    <ListingClient
      listing={listing}
      reservations={reservations}
      currentUser={currentUser}
    />
  );
}
