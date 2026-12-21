import { notFound } from 'next/navigation';
import { BOOKING_ENABLED } from '../features';
import BookingPage from './BookingPage';

export default function BookingRoute() {
  if (!BOOKING_ENABLED) notFound();
  return <BookingPage />;
}
