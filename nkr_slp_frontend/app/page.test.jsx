import { cleanup, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import HomePage from './page';

const flags = vi.hoisted(() => ({ bookingEnabled: false, emailEnabled: true }));

vi.mock('./features', () => ({
  get BOOKING_ENABLED() {
    return flags.bookingEnabled;
  },
  get isEmailEnabled() {
    return flags.emailEnabled;
  },
}));

beforeEach(() => {
  window.localStorage.setItem('site-language', 'en');
});

afterEach(() => {
  cleanup();
  window.localStorage.clear();
  document.documentElement.lang = 'he';
  document.documentElement.dir = 'rtl';
});

describe('HomePage locale', () => {
  it('restores English and synchronizes document language and direction', async () => {
    render(<HomePage />);

    expect(await screen.findByRole('heading', { level: 1, name: /naama kalish reich/i })).toBeInTheDocument();
    await waitFor(() => {
      expect(document.documentElement.lang).toBe('en');
      expect(document.documentElement.dir).toBe('ltr');
      expect(document.title).toBe('Naama Kalish Reich | Speech-Language Pathologist in Ra\'anana');
    });
  });
});

describe('HomePage booking flag', () => {
  const bookingHrefs = () => screen.getAllByRole('link').map((link) => link.getAttribute('href')).filter((href) => href === '/booking');

  it('hides booking links and sends calls to action to contact when disabled', async () => {
    flags.bookingEnabled = false;
    render(<HomePage />);

    expect(await screen.findByRole('link', { name: 'Let’s talk' })).toHaveAttribute('href', '#contact');
    expect(screen.getByRole('link', { name: 'Arrange an introductory conversation' })).toHaveAttribute('href', '#contact');
    expect(screen.queryByRole('link', { name: 'Book a session' })).not.toBeInTheDocument();
    expect(bookingHrefs()).toHaveLength(0);
  });

  it('links to booking when enabled', async () => {
    flags.bookingEnabled = true;
    render(<HomePage />);

    expect(await screen.findByRole('link', { name: 'Let’s talk' })).toHaveAttribute('href', '/booking');
    expect(screen.getByRole('link', { name: 'Arrange an introductory conversation' })).toHaveAttribute('href', '/booking');
    expect(screen.getByRole('link', { name: 'Book a session' })).toHaveAttribute('href', '/booking');
  });
});

describe('HomePage email flag', () => {
  afterEach(() => {
    flags.emailEnabled = true;
    window.history.replaceState(null, '', '/');
  });

  const emailHrefs = (container) => [...container.querySelectorAll('a')]
    .map((link) => link.getAttribute('href'))
    .filter((href) => href === '#contact-form' || href?.startsWith('mailto:'));

  it('offers the form and the email links when enabled', async () => {
    const { container } = render(<HomePage />);
    await screen.findByRole('link', { name: 'Skip to content' });

    expect(emailHrefs(container)).toEqual(expect.arrayContaining(['#contact-form', 'mailto:kalishn@gmail.com']));
  });

  it('removes them when disabled', async () => {
    flags.emailEnabled = false;
    window.history.replaceState(null, '', '/#contact-form');
    const { container } = render(<HomePage />);
    await screen.findByRole('link', { name: 'Skip to content' });

    expect(emailHrefs(container)).toEqual([]);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});

describe('HomePage accessibility', () => {
  it('gives every navigation region its own name', async () => {
    render(<HomePage />);
    await screen.findByRole('link', { name: 'Skip to content' });

    const names = screen.getAllByRole('navigation').map((nav) => nav.getAttribute('aria-label'));
    expect(new Set(names).size).toBe(names.length);
  });

  it('keeps a space between words split across heading lines', async () => {
    render(<HomePage />);

    expect(await screen.findByRole('heading', { level: 1, name: 'Naama Kalish Reich, Speech-Language Pathologist' })).toBeInTheDocument();
    document.querySelectorAll('h1 br, h2 br, h3 br').forEach((br) => {
      expect(br.previousSibling?.textContent).toMatch(/\s$/);
    });
  });

  it('offers a skip link to the main content', async () => {
    const { container } = render(<HomePage />);

    expect(await screen.findByRole('link', { name: 'Skip to content' })).toHaveAttribute('href', '#main');
    expect(container.querySelector('main')).toHaveAttribute('id', 'main');
  });

  it('hides the decorative hero monogram from assistive technology', async () => {
    render(<HomePage />);

    const monograms = await screen.findAllByText('נ');
    monograms.forEach((monogram) => expect(monogram).toHaveAttribute('aria-hidden', 'true'));
  });

  it('marks the English developer credit as English', async () => {
    render(<HomePage />);

    expect(await screen.findByText(/Powered by/)).toHaveAttribute('lang', 'en');
  });
});
