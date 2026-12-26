import { describe, expect, it } from 'vitest';
import site from '../config/site.json';
import { metadata } from './layout';
import { metadata as colleaguesMetadata } from './colleagues/page';
import robots from './robots';
import sitemap from './sitemap';
import he from '../translations/he.json';

describe('site metadata', () => {
  it('uses the same Hebrew titles as the pages set in the browser', () => {
    expect(he.pageTitle).toBe(metadata.title);
    expect(he.colleagues.pageTitle).toBe(colleaguesMetadata.title);
  });

  it('resolves relative URLs against the configured site URL', () => {
    expect(metadata.metadataBase.href).toBe(new URL(site.url).href);
    expect(metadata.alternates.canonical).toBe('/');
  });

  it('serves a tab icon for each color scheme', () => {
    expect(metadata.icons.icon).toEqual([
      expect.objectContaining({ url: '/icon-dark.png', media: '(prefers-color-scheme: dark)' }),
      expect.objectContaining({ url: '/icon-light.png', media: '(prefers-color-scheme: light)' }),
    ]);
  });

  it('describes the social preview card', () => {
    expect(metadata.openGraph).toMatchObject({
      type: 'website',
      url: '/',
      locale: 'he_IL',
      siteName: 'נעמה קליש רייך',
      title: metadata.title,
      description: metadata.description,
      images: [{ url: '/assets/og-image.jpg', width: 1200, height: 630 }],
    });
    expect(metadata.twitter).toMatchObject({ card: 'summary_large_image', images: ['/assets/og-image.jpg'] });
  });
});

describe('colleagues page metadata', () => {
  it('describes its own page and keeps the shared preview image', () => {
    const { title, description } = colleaguesMetadata;
    expect(title).not.toBe(metadata.title);
    expect(colleaguesMetadata.alternates.canonical).toBe('/colleagues');
    expect(colleaguesMetadata.openGraph).toEqual({ ...metadata.openGraph, url: '/colleagues', title, description });
    expect(colleaguesMetadata.twitter).toEqual({ ...metadata.twitter, title, description });
  });
});

describe('robots.txt', () => {
  it('allows crawling and points to the sitemap', () => {
    expect(robots()).toEqual({
      rules: { userAgent: '*', allow: '/' },
      sitemap: `${site.url}/sitemap.xml`,
    });
  });
});

describe('sitemap.xml', () => {
  it('lists the public pages while booking is disabled', () => {
    expect(sitemap()).toEqual([{ url: `${site.url}/` }, { url: `${site.url}/colleagues` }]);
  });
});
