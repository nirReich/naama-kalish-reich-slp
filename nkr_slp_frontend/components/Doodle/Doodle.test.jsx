import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import i18n from '../../app/i18n';
import AboutSection from '../AboutSection/AboutSection';
import ApproachSection from '../ApproachSection/ApproachSection';
import ContactSection from '../ContactSection/ContactSection';
import HeroSection from '../HeroSection/HeroSection';
import ServicesSection from '../ServicesSection/ServicesSection';

const t = i18n.getFixedT('en');

describe('Doodle', () => {
  it.each([
    ['hero', HeroSection, 'squiggle'],
    ['about', AboutSection, 'speech'],
    ['services', ServicesSection, 'waves'],
    ['approach', ApproachSection, 'bubbles'],
    ['contact', ContactSection, 'plane'],
  ])('decorates the %s section once and stays hidden from screen readers', (_, Section, name) => {
    const { container } = render(<Section t={t} language="en" />);
    const doodles = container.querySelectorAll('[data-doodle]');

    expect(doodles).toHaveLength(1);
    expect(doodles[0]).toHaveAttribute('data-doodle', name);
    expect(doodles[0]).toHaveAttribute('aria-hidden', 'true');
  });
});
