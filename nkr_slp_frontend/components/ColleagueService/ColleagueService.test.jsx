import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ColleagueService from './ColleagueService';

describe('ColleagueService', () => {
  it('shows the service beside its described photo', () => {
    const { container } = render(<ColleagueService title="Workshops" description="Group sessions" doodle="waves" photos={[{ src: '/assets/workshop.webp', alt: 'A workshop', position: 'center 20%' }]} />);

    expect(screen.getByRole('heading', { level: 2, name: 'Workshops' })).toBeInTheDocument();
    expect(screen.getByText('Group sessions')).toBeInTheDocument();
    expect(container.querySelector('[data-doodle="waves"]')).toHaveAttribute('aria-hidden', 'true');
    const photo = screen.getByRole('img', { name: 'A workshop' });
    expect(photo).toHaveAttribute('src', '/assets/workshop.webp');
    expect(photo).toHaveStyle({ objectPosition: 'center 20%' });
  });

  it('gives a photo its own shape when asked', () => {
    render(<ColleagueService title="Consultations" description="One to one" doodle="waves" photos={[{ src: '/tall.webp', alt: 'A tall photo', ratio: '6 / 7' }]} />);

    expect(screen.getByRole('img', { name: 'A tall photo' }).parentElement.parentElement).toHaveStyle({ aspectRatio: '6 / 7' });
  });

  it('tilts a photo when asked', () => {
    render(<ColleagueService title="Consultations" description="One to one" doodle="waves" photos={[{ src: '/tilted.webp', alt: 'A tilted photo', tilt: '-3deg' }]} />);

    expect(screen.getByRole('img', { name: 'A tilted photo' }).parentElement.parentElement).toHaveStyle({ rotate: '-3deg' });
  });

  it('shows several photos together', () => {
    render(<ColleagueService title="Training" description="Guidance" doodle="waves" photos={[{ src: '/a.webp', alt: 'First' }, { src: '/b.webp', alt: 'Second' }]} />);

    expect(screen.getAllByRole('img').map((photo) => photo.alt)).toEqual(['First', 'Second']);
  });
});
