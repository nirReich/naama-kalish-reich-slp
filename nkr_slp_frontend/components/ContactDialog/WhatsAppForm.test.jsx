import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import i18n from '../../app/i18n';
import en from '../../translations/en.json';
import he from '../../translations/he.json';
import ContactDialog from './ContactDialog';

vi.mock('../../app/features', async (importOriginal) => ({ ...(await importOriginal()), isEmailEnabled: false }));

let open;
let fetchMock;

beforeEach(() => {
  open = vi.fn();
  fetchMock = vi.fn();
  vi.stubGlobal('open', open);
  vi.stubGlobal('fetch', fetchMock);
  window.history.replaceState(null, '', '/#contact-form');
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  window.history.replaceState(null, '', '/');
});

describe('ContactDialog with email disabled', () => {
  it.each([['he', he], ['en', en]])('opens WhatsApp with the details typed in %s', async (language, copy) => {
    const user = userEvent.setup();
    render(<ContactDialog t={i18n.getFixedT(language)} />);
    await user.type(await screen.findByLabelText(copy.whatsappForm.name), 'Dana Levi');
    await user.selectOptions(screen.getByLabelText(copy.contactForm.topic), 'speech');
    await user.type(screen.getByLabelText(copy.contactForm.message), 'Me & you? 100%{enter}שלום');
    await user.click(screen.getByRole('button', { name: copy.whatsappForm.submit }));

    const url = new URL(open.mock.calls[0][0]);
    expect(url.origin + url.pathname).toBe('https://wa.me/972502255125');
    expect(url.searchParams.get('text')).toBe([
      copy.whatsappForm.greeting,
      `${copy.whatsappForm.name}: Dana Levi`,
      `${copy.whatsappForm.topic}: ${copy.contactForm.topics.speech}`,
      'Me & you? 100%',
      'שלום',
    ].join('\n'));
    expect(fetchMock).not.toHaveBeenCalled();
    expect(screen.getByLabelText(copy.whatsappForm.name)).toHaveValue('Dana Levi');
  });

  it('marks the button with the WhatsApp icon', async () => {
    render(<ContactDialog t={i18n.getFixedT('en')} />);
    const button = await screen.findByRole('button', { name: en.whatsappForm.submit });

    expect(within(button).getByTestId('WhatsAppIcon')).toHaveAttribute('aria-hidden', 'true');
  });

  it('does not open WhatsApp while required fields are empty', async () => {
    render(<ContactDialog t={i18n.getFixedT('en')} />);
    await userEvent.setup().click(await screen.findByRole('button', { name: en.whatsappForm.submit }));

    expect(open).not.toHaveBeenCalled();
  });

  it('offers the phone number and does not ask for contact details', async () => {
    render(<ContactDialog t={i18n.getFixedT('en')} defaultTopic="colleagues" />);

    expect(await screen.findByRole('link', { name: '050-225-5125' })).toHaveAttribute('href', 'tel:+972502255125');
    expect(screen.getByLabelText(en.contactForm.topic)).toHaveValue('colleagues');
    expect(screen.queryByLabelText(en.contactForm.phone)).not.toBeInTheDocument();
    expect(screen.queryByLabelText(new RegExp(en.contactForm.email))).not.toBeInTheDocument();
  });
});
