import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import i18n from '../../app/i18n';
import en from '../../translations/en.json';
import ContactDialog from './ContactDialog';

vi.mock('../../app/features', async (importOriginal) => ({ ...(await importOriginal()), isEmailEnabled: true }));

const t = i18n.getFixedT('en');
const copy = en.contactForm;
let fetchMock;

beforeEach(() => {
  fetchMock = vi.fn(async () => ({ ok: true }));
  vi.stubGlobal('fetch', fetchMock);
  window.history.replaceState(null, '', '/#contact-form');
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  window.history.replaceState(null, '', '/');
});

async function fillAndSubmit(user, message = 'Hello') {
  await user.type(await screen.findByLabelText(copy.firstName), 'Dana');
  await user.type(screen.getByLabelText(copy.lastName), 'Levi');
  await user.type(screen.getByLabelText(copy.phone), '050-1234567');
  await user.type(screen.getByLabelText(`${copy.age} ${copy.optional}`), '4.5');
  await user.selectOptions(screen.getByLabelText(copy.topic), 'voice');
  await user.selectOptions(screen.getByLabelText(`${copy.referral} ${copy.optional}`), 'doctor');
  await user.type(screen.getByLabelText(copy.message), message);
  await user.click(screen.getByRole('button', { name: copy.submit }));
}

describe('ContactDialog', () => {
  it('stays closed without its hash', () => {
    window.history.replaceState(null, '', '/');
    render(<ContactDialog t={t} />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('starts on the other topic unless told otherwise', async () => {
    const { unmount } = render(<ContactDialog t={t} />);
    expect(await screen.findByLabelText(copy.topic)).toHaveValue('other');
    unmount();

    render(<ContactDialog t={t} defaultTopic="colleaguesTraining" />);
    expect(await screen.findByLabelText(copy.topic)).toHaveValue('colleaguesTraining');
  });

  it('sends the form and confirms', async () => {
    render(<ContactDialog t={t} />);
    await fillAndSubmit(userEvent.setup());

    expect(await screen.findByText(copy.successTitle)).toBeInTheDocument();
    expect(fetchMock.mock.calls[0][0]).toBe('/api/contact');
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual({
      firstName: 'Dana', lastName: 'Levi', phone: '050-1234567', email: '', age: '4.5', topic: 'voice', referral: 'doctor', message: 'Hello', website: '',
    });
  });

  it('strips HTML from the message but keeps plain text intact', async () => {
    render(<ContactDialog t={t} />);
    await fillAndSubmit(userEvent.setup(), 'Age < 5 & <b>shy</b><script>alert(1)</script>{enter}Thanks');

    await waitFor(() => expect(fetchMock).toHaveBeenCalled());
    expect(JSON.parse(fetchMock.mock.calls[0][1].body).message).toBe('Age < 5 & shy\nThanks');
  });

  it('keeps what was typed when sending fails', async () => {
    fetchMock.mockResolvedValue({ ok: false });
    render(<ContactDialog t={t} />);
    await fillAndSubmit(userEvent.setup());

    expect(await screen.findByRole('alert')).toHaveTextContent(copy.error);
    expect(screen.getByLabelText(copy.message)).toHaveValue('Hello');
  });

  it('does not send while required fields are empty', async () => {
    render(<ContactDialog t={t} />);
    await userEvent.setup().click(await screen.findByRole('button', { name: copy.submit }));
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('closes and clears the hash', async () => {
    render(<ContactDialog t={t} />);
    await userEvent.setup().click(await screen.findByRole('button', { name: copy.close }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(window.location.hash).toBe('');
  });
});
