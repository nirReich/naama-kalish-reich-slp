import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import BookingPage from './BookingPage';

const startsAt = new Date(Date.now() + 86_400_000);
startsAt.setUTCHours(7, 0, 0, 0);
const slot = {
  startsAt: startsAt.toISOString(),
  endsAt: new Date(startsAt.getTime() + 45 * 60_000).toISOString(),
};
const slotLabel = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Jerusalem',
  hour: '2-digit',
  minute: '2-digit',
}).format(startsAt);

let fetchMock;

beforeEach(() => {
  window.localStorage.setItem('site-language', 'en');
  fetchMock = vi.fn((url, options) => Promise.resolve({
    ok: true,
    json: () => Promise.resolve(options?.method === 'POST' ? { status: 'CONFIRMED' } : [slot]),
  }));
  vi.stubGlobal('fetch', fetchMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
  window.localStorage.clear();
});

describe('BookingPage duration', () => {
  it('uses the backend slot duration instead of a hardcoded value', async () => {
    const user = userEvent.setup();
    render(<BookingPage />);

    await user.click(await screen.findByRole('button', { name: slotLabel }));

    expect(fetchMock.mock.calls[0][0]).not.toContain('durationMinutes');
    expect(screen.getByText('Session length: 45 minutes')).toBeInTheDocument();

    await user.type(screen.getByLabelText(/full name/i), 'Sam Patient');
    await user.type(screen.getByLabelText(/email address/i), 'sam@example.com');
    await user.click(screen.getByRole('button', { name: 'Request appointment' }));

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2));
    const [, postOptions] = fetchMock.mock.calls[1];
    expect(JSON.parse(postOptions.body)).toMatchObject({ startsAt: slot.startsAt, durationMinutes: 45 });
  });
});
