// @vitest-environment node
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import site from '../config/site.json';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const config = JSON.parse(read('../wrangler.jsonc'));
const { staging } = config.env;

describe('staging environment', () => {
  it('deploys to its own worker and rate limiter', () => {
    expect(staging.name).not.toBe(config.name);
    expect(staging.ratelimits[0].namespace_id).not.toBe(config.ratelimits[0].namespace_id);
  });

  it('requires its own contact recipient', () => {
    expect(staging.secrets.required).toContain('CONTACT_TO');
    expect(JSON.stringify(staging)).not.toContain(site.email);
  });

  it('is the only host hidden from search engines', () => {
    const headers = read('../public/_headers');
    expect(headers.match(/^\S+/gm)).toEqual([`https://${staging.name}.reich-nir.workers.dev/*`]);
    expect(headers).toContain('X-Robots-Tag: noindex');
  });
});
