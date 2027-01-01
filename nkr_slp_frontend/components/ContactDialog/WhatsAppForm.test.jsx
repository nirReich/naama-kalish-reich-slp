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
    await user.type(screen.getByLabelText(`${copy.contactForm.age} ${copy.contactForm.optional}`), '4.5');
    await user.selectOptions(screen.getByLabelText(copy.contactForm.topic), 'speech');
    await user.selectOptions(screen.getByLabelText(`${copy.contactForm.referral} ${copy.contactForm.optional}`), 'friend');
    await user.type(screen.getByLabelText(copy.contactForm.message), 'Me & you? 100%{enter}שלום');
    await user.click(screen.getByRole('button', { name: copy.whatsappForm.submit }));

    const url = new URL(open.mock.calls[0][0]);
    expect(url.origin + url.pathname).toBe('https://wa.me/972502255125');
    expect(url.searchParams.get('text')).toBe([
      copy.whatsappForm.greeting,
      `${copy.whatsappForm.name}: Dana Levi`,
      `${copy.contactForm.age}: 4.5`,
      `${copy.whatsappForm.topic}: ${copy.contactForm.topics.speech}`,
      `${copy.contactForm.referral}: ${copy.contactForm.referrals.friend}`,
      'Me & you? 100%',
      'שלום',
    ].join('\n'));
    expect(fetchMock).not.toHaveBeenCalled();
    expect(screen.getByLabelText(copy.whatsappForm.name)).toHaveValue('Dana Levi');
  });

  it('leaves the age and referral out of the message when they are empty', async () => {
    const user = userEvent.setup();
    render(<ContactDialog t={i18n.getFixedT('en')} />);
    await user.type(await screen.findByLabelText(en.whatsappForm.name), 'Dana');
    await user.selectOptions(screen.getByLabelText(en.contactForm.topic), 'feeding');
    await user.type(screen.getByLabelText(en.contactForm.message), 'Hello');
    await user.click(screen.getByRole('button', { name: en.whatsappForm.submit }));

    expect(new URL(open.mock.calls[0][0]).searchParams.get('text')).toBe([
      en.whatsappForm.greeting,
      `${en.whatsappForm.name}: Dana`,
      `${en.whatsappForm.topic}: ${en.contactForm.topics.feeding}`,
      'Hello',
    ].join('\n'));
  });

  it('lists the topics and referral sources', async () => {
    render(<ContactDialog t={i18n.getFixedT('he')} />);
    const options = (select) => within(select).getAllByRole('option').map((option) => option.textContent);

    expect(options(await screen.findByLabelText(he.contactForm.topic))).toEqual([
      'שפה ותקשורת לקטנטנים', 'דיבור והיגוי', 'הפרעות קול', 'תפקודי פה', 'ייעוץ אכילה',
      'לעמיתים - תיאום הדרכה', 'לעמיתים - תיאום הרצאה', 'לעמיתים - תיאום סדנאות', 'נושא אחר',
    ]);
    expect(screen.getByLabelText('איך הגעת אליי? (לא חובה)')).toHaveValue('');
    expect(options(screen.getByLabelText('איך הגעת אליי? (לא חובה)'))).toEqual([
      '', 'הפניה מרופא/ה', 'המלצה מחברים', 'אינסטגרם', 'פייסבוק', 'גוגל',
    ]);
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
    render(<ContactDialog t={i18n.getFixedT('en')} defaultTopic="colleaguesTraining" />);

    expect(await screen.findByRole('link', { name: '050-225-5125' })).toHaveAttribute('href', 'tel:+972502255125');
    expect(screen.getByLabelText(en.contactForm.topic)).toHaveValue('colleaguesTraining');
    expect(screen.queryByLabelText(en.contactForm.phone)).not.toBeInTheDocument();
    expect(screen.queryByLabelText(new RegExp(en.contactForm.email))).not.toBeInTheDocument();
  });
});
