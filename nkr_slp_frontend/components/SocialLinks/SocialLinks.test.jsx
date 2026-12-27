import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import SocialLinks from './SocialLinks';

const flags = vi.hoisted(() => ({ emailEnabled: true }));

vi.mock('../../app/features', async (importOriginal) => ({
  ...(await importOriginal()),
  get isEmailEnabled() {
    return flags.emailEnabled;
  },
}));

afterEach(() => {
  flags.emailEnabled = true;
});

describe('SocialLinks', () => {
  it('renders the supplied social and contact links', () => {
    render(<SocialLinks />);

    expect(screen.getByRole('link', { name: 'Instagram' })).toHaveAttribute('href', 'https://www.instagram.com/naamakalishreich_slp_dub/');
    expect(screen.getByRole('link', { name: 'WhatsApp' })).toHaveAttribute('href', 'https://wa.me/972502255125');
    expect(screen.getByRole('link', { name: 'Facebook' })).toHaveAttribute('href', 'https://www.facebook.com/naamaklinait');
    expect(screen.getByRole('link', { name: 'Google' })).toHaveAttribute('href', 'https://www.google.com/search?q=%D7%A0%D7%A2%D7%9E%D7%94+%D7%A7%D7%9C%D7%99%D7%A9+%D7%A8%D7%99%D7%99%D7%9A');
    expect(screen.getByRole('link', { name: 'Email' })).toHaveAttribute('href', 'mailto:kalishn@gmail.com');
  });

  it('leaves out only the email link when email is disabled', () => {
    flags.emailEnabled = false;
    render(<SocialLinks />);

    expect(screen.getAllByRole('link').map((link) => link.getAttribute('aria-label'))).toEqual(['Instagram', 'WhatsApp', 'Facebook', 'Google']);
  });

  it('uses the round Facebook and Gmail logos', () => {
    render(<SocialLinks />);

    expect(screen.getByTestId('FacebookRoundedIcon')).toBeInTheDocument();
    expect(screen.getByTestId('GmailIcon')).toBeInTheDocument();
  });
});
