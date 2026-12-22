import { act, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import NotFound from './not-found';

afterEach(() => {
  vi.unstubAllGlobals();
  window.localStorage.clear();
  document.documentElement.lang = 'he';
  document.documentElement.dir = 'rtl';
});

describe('NotFound', () => {
  it('shows the logo, a message and a link home in Hebrew by default', async () => {
    render(<NotFound />);

    expect(screen.getByRole('img', { name: 'נעמה קליש רייך' })).toHaveAttribute('src', '/assets/nkr-logo-full.webp');
    expect(screen.getByRole('heading', { level: 1, name: 'הדף לא נמצא' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'חזרה לדף הבית' })).toHaveAttribute('href', '/');
  });

  it('follows the saved English preference', async () => {
    window.localStorage.setItem('site-language', 'en');
    render(<NotFound />);

    expect(await screen.findByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to home page' })).toHaveAttribute('href', '/');
    await waitFor(() => expect(document.documentElement.dir).toBe('ltr'));
  });

  it('sizes the logo to the height of the text block', () => {
    let notify;
    vi.stubGlobal('ResizeObserver', class {
      constructor(callback) { notify = callback; }
      observe() {}
      disconnect() {}
    });
    const { container } = render(<NotFound />);
    const text = screen.getByRole('heading', { level: 1 }).parentElement;
    Object.defineProperty(text, 'offsetHeight', { value: 236 });

    act(() => notify());

    expect(container.querySelector('main').style.getPropertyValue('--logo-height')).toBe('236px');
  });
});
