import { existsSync } from 'node:fs';
import { cleanup, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import en from '../../translations/en.json';
import he from '../../translations/he.json';
import i18n from '../i18n';
import ColleaguesPage from './ColleaguesPage';

const flags = vi.hoisted(() => ({ emailEnabled: true }));

vi.mock('../features', async (importOriginal) => ({
  ...(await importOriginal()),
  get isEmailEnabled() {
    return flags.emailEnabled;
  },
}));

afterEach(async () => {
  flags.emailEnabled = true;
  cleanup();
  window.localStorage.clear();
  window.history.replaceState(null, '', '/');
  await i18n.changeLanguage('he');
});

describe('ColleaguesPage', () => {
  it('presents the services in order in Hebrew', () => {
    render(<ColleaguesPage />);

    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
    const services = screen.getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent);
    expect(services.slice(0, 3)).toEqual(['ייעוצים', 'הדרכות', 'סדנאות ולמידת עמיתים']);
    expect(document.documentElement.dir).toBe('rtl');
  });

  it('shows existing, described photos for each service', () => {
    render(<ColleaguesPage />);

    Object.values(he.colleagues.services).flatMap(({ title, description, ...alts }) => Object.values(alts)).forEach((name) => {
      const photo = screen.getByRole('img', { name });
      expect(existsSync(`public${photo.getAttribute('src')}`)).toBe(true);
    });
  });

  it('restores English', async () => {
    window.localStorage.setItem('site-language', 'en');
    render(<ColleaguesPage />);

    expect(await screen.findByRole('heading', { level: 2, name: en.colleagues.services.workshops.title })).toBeInTheDocument();
    await waitFor(() => expect(document.documentElement.dir).toBe('ltr'));
    expect(document.title).toBe(en.colleagues.pageTitle);
  });

  it('links to the contact form and back to the homepage sections', () => {
    render(<ColleaguesPage />);

    expect(screen.getByRole('link', { name: he.colleagues.primary })).toHaveAttribute('href', '#contact-form');
    expect(screen.getByRole('link', { name: he.colleagues.closing.button })).toHaveAttribute('href', '#contact-form');
    expect(screen.getByRole('link', { name: he.nav.about })).toHaveAttribute('href', '/#about');
  });

  it('shows the phone, clinic address and map in the closing section', () => {
    render(<ColleaguesPage />);
    const contact = screen.getByRole('heading', { level: 2, name: `${he.colleagues.closing.title} ${he.colleagues.closing.titleAccent}` }).closest('section');

    expect(contact).toHaveAttribute('id', 'contact');
    expect(within(contact).getByRole('link', { name: '050-225-5125' })).toHaveAttribute('href', 'tel:+972502255125');
    expect(within(contact).getByText(/רחוב סשה ארגוב 20/)).toBeInTheDocument();
    expect(within(contact).getByTitle(/רחוב סשה ארגוב 20/)).toHaveAttribute('src', expect.stringContaining('output=embed'));
  });

  it('prefills every WhatsApp link with the colleagues message', () => {
    const { container } = render(<ColleaguesPage />);
    const texts = [...container.querySelectorAll('a[href^="https://wa.me/"]')].map((link) => new URL(link.href).searchParams.get('text'));

    expect(texts).toEqual(Array(3).fill(he.whatsapp.colleagues));
  });

  it('scrolls to the contact details and keeps the form when email is disabled', () => {
    flags.emailEnabled = false;
    render(<ColleaguesPage />);

    expect(screen.getByRole('link', { name: he.colleagues.primary })).toHaveAttribute('href', '#contact');
    expect(screen.getByRole('link', { name: he.colleagues.closing.button })).toHaveAttribute('href', '#contact-form');
  });

  it('opens the form on a colleagues topic', async () => {
    window.history.replaceState(null, '', '/colleagues#contact-form');
    render(<ColleaguesPage />);

    expect(await screen.findByLabelText(he.contactForm.topic)).toHaveValue('colleaguesTraining');
  });
});
