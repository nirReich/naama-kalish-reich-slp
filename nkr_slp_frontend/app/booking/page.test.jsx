import { describe, expect, it, vi } from 'vitest';
import { notFound } from 'next/navigation';
import BookingRoute from './page';

const flags = vi.hoisted(() => ({ bookingEnabled: false }));

vi.mock('../features', () => ({
  get BOOKING_ENABLED() {
    return flags.bookingEnabled;
  },
}));
vi.mock('next/navigation', () => ({ notFound: vi.fn() }));

describe('booking route', () => {
  it('returns not found when booking is disabled', () => {
    flags.bookingEnabled = false;
    BookingRoute();
    expect(notFound).toHaveBeenCalled();
  });

  it('renders the booking page when booking is enabled', () => {
    flags.bookingEnabled = true;
    expect(BookingRoute()).not.toBeNull();
    expect(notFound).not.toHaveBeenCalled();
  });
});
