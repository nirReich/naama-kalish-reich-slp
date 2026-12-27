import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import i18n from '../../app/i18n';
import he from '../../translations/he.json';
import en from '../../translations/en.json';
import SiteFooter from '../SiteFooter/SiteFooter';

const flags = vi.hoisted(() => ({ emailEnabled: false }));

vi.mock('../../app/features', async (importOriginal) => ({
  ...(await importOriginal()),
  get isEmailEnabled() {
    return flags.emailEnabled;
  },
}));

const t = i18n.getFixedT('en');
const docs = ['accessibility', 'privacy', 'terms'];

afterEach(() => {
  flags.emailEnabled = false;
  window.history.replaceState(null, '', '/');
});

describe('LegalDialog', () => {
  it.each(docs)('opens the %s document from the footer link', async (doc) => {
    const user = userEvent.setup();
    render(<SiteFooter t={t} />);

    await user.click(screen.getByRole('link', { name: en.legal[doc].title }));

    const dialog = await screen.findByRole('dialog', { name: en.legal[doc].title });
    expect(within(dialog).getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual(
      expect.arrayContaining(en.legal[doc].sections.map((section) => section.heading)),
    );
    expect(dialog.textContent).not.toContain('{{');
  });

  it.each([[true, 'email', 'whatsapp'], [false, 'whatsapp', 'email']])('describes how the form works (email enabled: %s)', async (enabled, shown, hidden) => {
    flags.emailEnabled = enabled;
    window.history.replaceState(null, '', '/#privacy');
    render(<SiteFooter t={t} />);

    const dialog = await screen.findByRole('dialog');
    expect(dialog).toHaveTextContent(en.legal.formDelivery[shown]);
    expect(dialog).not.toHaveTextContent(en.legal.formDelivery[hidden]);
  });

  it('opens directly from a hash link', async () => {
    window.history.replaceState(null, '', '/#privacy');
    render(<SiteFooter t={t} />);

    expect(await screen.findByRole('dialog', { name: en.legal.privacy.title })).toBeInTheDocument();
  });

  it('closes with the close button and clears the hash', async () => {
    const user = userEvent.setup();
    render(<SiteFooter t={t} />);
    await user.click(screen.getByRole('link', { name: en.legal.terms.title }));
    const dialog = await screen.findByRole('dialog');

    await user.click(within(dialog).getByRole('button', { name: en.legal.close }));

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(window.location.hash).toBe('');
  });

  it('closes when the hash goes away, as with the back button', async () => {
    window.history.replaceState(null, '', '/#terms');
    render(<SiteFooter t={t} />);
    await screen.findByRole('dialog');

    act(() => {
      window.history.replaceState(null, '', '/');
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('shows contact details from the site config', async () => {
    window.history.replaceState(null, '', '/#accessibility');
    render(<SiteFooter t={t} />);

    const dialog = await screen.findByRole('dialog');
    expect(within(dialog).getByRole('link', { name: '050-225-5125' })).toHaveAttribute('href', 'tel:+972502255125');
    expect(within(dialog).getByRole('link', { name: 'kalishn@gmail.com' })).toHaveAttribute('href', 'mailto:kalishn@gmail.com');
  });
});

describe('legal translations', () => {
  it.each(docs)('%s has matching Hebrew and English structure', (doc) => {
    const shape = (sections) => sections.map((s) => [Boolean(s.heading), s.paragraphs?.length ?? 0, s.items?.length ?? 0]);
    expect(shape(he.legal[doc].sections)).toEqual(shape(en.legal[doc].sections));
  });
});
