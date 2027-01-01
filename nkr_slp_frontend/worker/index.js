import { isEmailEnabled } from '../app/features';
import site from '../config/site.json';

export const TOPICS = {
  language: 'שפה ותקשורת לקטנטנים',
  speech: 'דיבור והיגוי',
  voice: 'הפרעות קול',
  oral: 'תפקודי פה',
  feeding: 'ייעוץ אכילה',
  colleaguesTraining: 'לעמיתים - תיאום הדרכה',
  colleaguesLecture: 'לעמיתים - תיאום הרצאה',
  colleaguesWorkshops: 'לעמיתים - תיאום סדנאות',
  other: 'נושא אחר',
};

export const REFERRALS = {
  doctor: 'הפניה מרופא/ה',
  friend: 'המלצה מחברים',
  instagram: 'אינסטגרם',
  facebook: 'פייסבוק',
  google: 'גוגל',
};

const LIMITS = { firstName: 60, lastName: 60, phone: 20, email: 254, age: 30, referral: 20, message: 2000 };
const MAX_BODY_LENGTH = 20000;
const PHONE = /^[0-9 +()-]{9,20}$/;
const EMAIL = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

const reply = (status) => Response.json({ ok: status === 200 }, { status });

function parse(body) {
  if (!body || typeof body !== 'object') return null;
  const values = Object.fromEntries(Object.keys(LIMITS).map((key) => [key, typeof body[key] === 'string' ? body[key].trim() : '']));
  const withinLimits = Object.entries(LIMITS).every(([key, limit]) => values[key].length <= limit);
  const valid = withinLimits
    && values.firstName && values.lastName && values.message
    && PHONE.test(values.phone)
    && (!values.email || EMAIL.test(values.email))
    && (!values.referral || Object.hasOwn(REFERRALS, values.referral))
    && Object.hasOwn(TOPICS, body.topic);
  return valid ? { ...values, topic: TOPICS[body.topic], referral: REFERRALS[values.referral] } : null;
}

async function handleContact(request, env) {
  if (!isEmailEnabled) return reply(503);
  if (request.method !== 'POST') return reply(405);
  if (request.headers.get('origin') !== new URL(request.url).origin) return reply(403);

  const { success } = await env.CONTACT_RATE_LIMITER.limit({ key: request.headers.get('cf-connecting-ip') ?? 'unknown' });
  if (!success) return reply(429);

  const raw = await request.text();
  if (raw.length > MAX_BODY_LENGTH) return reply(413);

  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return reply(400);
  }
  if (body?.website) return reply(200);

  const contact = parse(body);
  if (!contact) return reply(400);

  const name = `${contact.firstName} ${contact.lastName}`.replace(/\s+/g, ' ');
  try {
    await env.CONTACT_EMAIL.send({
      from: { email: `website@${new URL(site.url).hostname}`, name: 'אתר נעמה קליש רייך' },
      to: env.CONTACT_TO ?? site.email,
      ...(contact.email && { replyTo: contact.email }),
      subject: `פנייה חדשה מהאתר: ${name}`,
      text: [
        `שם: ${name}`,
        `טלפון: ${contact.phone}`,
        `מייל: ${contact.email || 'לא נמסר'}`,
        `גיל: ${contact.age || 'לא נמסר'}`,
        `נושא: ${contact.topic}`,
        `איך הגיעו: ${contact.referral ?? 'לא נמסר'}`,
        '',
        contact.message,
      ].join('\n'),
    });
  } catch (error) {
    console.error('Contact email failed', error?.code);
    return reply(502);
  }
  return reply(200);
}

export default {
  fetch(request, env) {
    if (new URL(request.url).pathname === '/api/contact') return handleContact(request, env);
    return env.ASSETS.fetch(request);
  },
};
