import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import i18n from '../../app/i18n';
import SiteFooter from './SiteFooter';

const t = i18n.getFixedT('en');

describe('SiteFooter', () => {
  it('contains the centered social links navigation', () => {
    const { container } = render(<SiteFooter t={t} />);
    const socialLinks = screen.getByRole('navigation', { name: 'Social links in the footer' });

    expect(container.querySelector('footer')).toContainElement(socialLinks);
  });

  it('links to the legal documents', () => {
    render(<SiteFooter t={t} />);
    const legal = screen.getByRole('navigation', { name: 'Legal information' });

    expect(within(legal).getByRole('link', { name: 'Accessibility statement' })).toHaveAttribute('href', '#accessibility');
    expect(within(legal).getByRole('link', { name: 'Privacy policy' })).toHaveAttribute('href', '#privacy');
    expect(within(legal).getByRole('link', { name: 'Terms of use' })).toHaveAttribute('href', '#terms');
  });

  it('contains the developer credit', () => {
    const { container } = render(<SiteFooter t={t} />);

    expect(container.querySelector('footer')).toContainElement(screen.getByText(/Powered by/));
  });

  it('has no back-to-top monogram link', () => {
    render(<SiteFooter t={t} />);

    expect(screen.queryByRole('link', { name: /NKR/ })).not.toBeInTheDocument();
  });
});
