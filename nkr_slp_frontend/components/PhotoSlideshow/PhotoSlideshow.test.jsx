import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import PhotoSlideshow from './PhotoSlideshow';
import styles from './PhotoSlideshow.module.css';

const photos = ['/a.webp', '/b.webp', '/c.webp'].map((src) => ({ src, position: 'center' }));
const renderSlideshow = () => render(<PhotoSlideshow photos={photos} label="Therapy" pauseLabel="Pause" playLabel="Play" />);
const activePhoto = (container) => container.querySelector(`.${styles.active}`).getAttribute('src');
const advance = (ms) => act(() => vi.advanceTimersByTime(ms));

describe('PhotoSlideshow', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('changes photo every five seconds and loops', () => {
    const { container } = renderSlideshow();

    expect(activePhoto(container)).toBe('/a.webp');
    advance(4999);
    expect(activePhoto(container)).toBe('/a.webp');
    advance(1);
    expect(activePhoto(container)).toBe('/b.webp');
    advance(10000);
    expect(activePhoto(container)).toBe('/a.webp');
  });

  it('pauses and resumes', () => {
    const { container } = renderSlideshow();

    fireEvent.click(screen.getByRole('button', { name: 'Pause' }));
    advance(15000);
    expect(activePhoto(container)).toBe('/a.webp');

    fireEvent.click(screen.getByRole('button', { name: 'Play' }));
    advance(5000);
    expect(activePhoto(container)).toBe('/b.webp');
  });

  it('starts paused when reduced motion is preferred', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    const { container } = renderSlideshow();

    advance(15000);
    expect(activePhoto(container)).toBe('/a.webp');
    expect(screen.getByRole('button', { name: 'Play' })).toBeInTheDocument();
  });

  it('exposes the photos as one labelled image', () => {
    renderSlideshow();

    expect(screen.getByRole('img', { name: 'Therapy' })).toBeInTheDocument();
  });
});
