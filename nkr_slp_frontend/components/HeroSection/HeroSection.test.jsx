import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import i18n from '../../app/i18n';
import HeroSection from './HeroSection';

const t = i18n.getFixedT('en');
const follows = (a, b) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);

describe('HeroSection', () => {
  it('has no link to the services section', () => {
    render(<HeroSection t={t} />);

    expect(screen.queryByRole('link', { name: /treatment areas/i })).not.toBeInTheDocument();
    expect(document.querySelector('a[href="#services"]')).toBeNull();
  });

  it('shows the logo text as the main heading', () => {
    render(<HeroSection t={t} />);
    const heading = screen.getByRole('heading', { level: 1, name: `${t('brand')}, ${t('profession')}` });

    expect(heading.querySelector('img')).toHaveAttribute('src', '/assets/nkr-logo-text-transparent.webp');
  });

  it('shows the cutout portrait', () => {
    render(<HeroSection t={t} />);

    expect(screen.getByRole('img', { name: t('hero.portraitAlt') })).toHaveAttribute('src', '/assets/naama-cutout.webp');
  });

  it('shows the trust message once, in the circle', () => {
    const { container } = render(<HeroSection t={i18n.getFixedT('he')} />);

    expect(container).toHaveTextContent('ההתקדמות מתחילהבקשר של אמון');
    expect(screen.getByTestId('FavoriteBorderIcon')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getAllByText(/התקדמות מתחילה/)).toHaveLength(1);
  });

  it('shows the logo text, then the description, then the contact button', () => {
    render(<HeroSection t={t} />);
    const description = screen.getByText(t('hero.description'));
    const heading = screen.getByRole('heading', { level: 1 });
    const button = screen.getByRole('link', { name: t('hero.primary') });

    expect(follows(heading, description)).toBe(true);
    expect(follows(description, button)).toBe(true);
  });
});
