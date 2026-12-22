import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ContactSection from './ContactSection';

const t = (key) => (key === 'contact.map' ? 'Open map' : key);

describe('ContactSection', () => {
  it('does not render a duplicate footer row', () => {
    render(<ContactSection t={t} language="en" />);

    expect(screen.queryByRole('link', { name: 'backToTop ↑' })).not.toBeInTheDocument();
  });

  it('shows the phone number from the site config', () => {
    render(<ContactSection t={t} language="en" />);

    expect(screen.getByRole('link', { name: '050-225-5125' })).toHaveAttribute('href', 'tel:+972502255125');
  });

  it('shows only the Ra\'anana clinic with a map link', () => {
    render(<ContactSection t={t} language="en" />);

    expect(screen.getByText(/20 Sasha Argov Street/)).toBeInTheDocument();
    expect(screen.getByText(/Ra'anana/)).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /^Open map/ })).toHaveLength(1);
    expect(screen.getByRole('link', { name: 'Open map: 20 Sasha Argov Street' })).toHaveAttribute('href', expect.stringContaining('Sasha'));
  });

  it('shows clinic addresses in Hebrew when the language is Hebrew', () => {
    render(<ContactSection t={t} language="he" />);

    expect(screen.getByText(/רחוב סשה ארגוב 20/)).toBeInTheDocument();
    expect(screen.getByTitle('Open map: רחוב סשה ארגוב 20')).toBeInTheDocument();
  });
});
