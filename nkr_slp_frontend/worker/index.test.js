// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from 'vitest';
import he from '../translations/he.json';
import worker, { REFERRALS, TOPICS } from './index';

const flags = vi.hoisted(() => ({ emailEnabled: true }));

vi.mock('../app/features', async (importOriginal) => ({
  ...(await importOriginal()),
  get isEmailEnabled() {
    return flags.emailEnabled;
  },
}));

const URL_BASE = 'https://naamakalish.com';
const valid = { firstName: 'דנה', lastName: 'לוי', phone: '050-1234567', email: 'dana@example.com', topic: 'speech', message: 'אשמח לשיחה' };
let env;

const post = (body, headers = {}) => worker.fetch(new Request(`${URL_BASE}/api/contact`, {
  method: 'POST',
  headers: { origin: URL_BASE, 'cf-connecting-ip': '1.2.3.4', ...headers },
  body: typeof body === 'string' ? body : JSON.stringify(body),
}), env);

beforeEach(() => {
  flags.emailEnabled = true;
  vi.spyOn(console, 'error').mockImplementation(() => {});
  env = {
    ASSETS: { fetch: vi.fn(async () => new Response('asset')) },
    CONTACT_EMAIL: { send: vi.fn(async () => ({ messageId: '1' })) },
    CONTACT_RATE_LIMITER: { limit: vi.fn(async () => ({ success: true })) },
  };
});

describe('contact endpoint', () => {
  it('emails the submission to the clinic', async () => {
    expect((await post(valid)).status).toBe(200);

    const mail = env.CONTACT_EMAIL.send.mock.calls[0][0];
    expect(mail).toMatchObject({ to: 'kalishn@gmail.com', from: { email: 'website@naamakalish.com' }, replyTo: 'dana@example.com' });
    expect(mail.subject).toContain('דנה לוי');
    ['050-1234567', 'דיבור והיגוי', 'אשמח לשיחה'].forEach((text) => expect(mail.text).toContain(text));
  });

  it('names the colleagues topic in the email', async () => {
    expect((await post({ ...valid, topic: 'colleaguesLecture' })).status).toBe(200);
    expect(env.CONTACT_EMAIL.send.mock.calls[0][0].text).toContain('נושא: לעמיתים - תיאום הרצאה');
  });

  it('includes the age and referral in the email', async () => {
    expect((await post({ ...valid, age: '4.5', referral: 'doctor' })).status).toBe(200);
    const { text } = env.CONTACT_EMAIL.send.mock.calls[0][0];
    expect(text).toContain('גיל: 4.5');
    expect(text).toContain('איך הגיעו: הפניה מרופא/ה');
  });

  it('accepts a submission without an age or referral', async () => {
    expect((await post({ ...valid, age: '', referral: '' })).status).toBe(200);
    const { text } = env.CONTACT_EMAIL.send.mock.calls[0][0];
    expect(text).toContain('גיל: לא נמסר');
    expect(text).toContain('איך הגיעו: לא נמסר');
  });

  it('emails the override address when one is set', async () => {
    env.CONTACT_TO = 'test@example.com';
    expect((await post(valid)).status).toBe(200);
    expect(env.CONTACT_EMAIL.send.mock.calls[0][0].to).toBe('test@example.com');
  });

  it('accepts a submission without an email address', async () => {
    expect((await post({ ...valid, email: '' })).status).toBe(200);
    expect(env.CONTACT_EMAIL.send.mock.calls[0][0]).not.toHaveProperty('replyTo');
  });

  it('keeps line breaks out of the subject', async () => {
    await post({ ...valid, firstName: 'a\r\nBcc: x@example.com' });
    expect(env.CONTACT_EMAIL.send.mock.calls[0][0].subject).not.toMatch(/[\r\n]/);
  });

  it.each([
    ['missing name', { ...valid, firstName: ' ' }],
    ['bad phone', { ...valid, phone: 'call me' }],
    ['bad email', { ...valid, email: 'nope' }],
    ['unknown topic', { ...valid, topic: 'toString' }],
    ['missing topic', { ...valid, topic: '' }],
    ['unknown referral', { ...valid, referral: 'toString' }],
    ['long age', { ...valid, age: 'x'.repeat(31) }],
    ['missing message', { ...valid, message: '' }],
    ['long message', { ...valid, message: 'x'.repeat(2001) }],
    ['null', null],
    ['invalid JSON', '{'],
  ])('rejects %s', async (_, body) => {
    expect((await post(body)).status).toBe(400);
    expect(env.CONTACT_EMAIL.send).not.toHaveBeenCalled();
  });

  it('silently drops submissions that fill the hidden field', async () => {
    expect((await post({ ...valid, website: 'spam' })).status).toBe(200);
    expect(env.CONTACT_EMAIL.send).not.toHaveBeenCalled();
  });

  it('rejects other origins, methods and repeated submissions', async () => {
    expect((await post(valid, { origin: 'https://example.com' })).status).toBe(403);
    expect((await worker.fetch(new Request(`${URL_BASE}/api/contact`), env)).status).toBe(405);
    env.CONTACT_RATE_LIMITER.limit.mockResolvedValue({ success: false });
    expect((await post(valid)).status).toBe(429);
    expect(env.CONTACT_EMAIL.send).not.toHaveBeenCalled();
  });

  it('refuses to send when email is disabled', async () => {
    flags.emailEnabled = false;
    expect((await post(valid)).status).toBe(503);
    expect(env.CONTACT_EMAIL.send).not.toHaveBeenCalled();
  });

  it('reports a failed email', async () => {
    env.CONTACT_EMAIL.send.mockRejectedValue(new Error('down'));
    expect((await post(valid)).status).toBe(502);
  });

  it('leaves every other path to the static site', async () => {
    expect(await (await worker.fetch(new Request(`${URL_BASE}/missing`), env)).text()).toBe('asset');
  });

  it('offers the same topics and referral sources as the form', () => {
    expect(TOPICS).toEqual(he.contactForm.topics);
    expect(REFERRALS).toEqual(he.contactForm.referrals);
  });
});
