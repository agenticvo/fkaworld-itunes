/* Guestbook on the radio page. Runs on Vercel, the entries are in a Redis database (Upstash, connected in the Vercel project).
   GET = the newest entries, POST {n: name, t: text} = a new one. Locally serve.py does the same with a file */
import { createHash } from 'node:crypto';

const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const KEY = 'guestbook', SHOWN = 200, NAME = 30, TEXT = 200, PER_HOUR = 10;

const redis = async (...cmds) => {
  const r = await fetch(URL_ + '/pipeline', { method: 'POST', headers: { Authorization: 'Bearer ' + TOKEN }, body: JSON.stringify(cmds) });
  if (!r.ok) throw new Error('redis ' + r.status);
  return (await r.json()).map(x => { if (x.error) throw new Error(x.error); return x.result; });
};
const reply = (data, status = 200) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
/* one line, without invisible control characters */
const clean = (s, max) => [...(typeof s == 'string' ? s : '').replace(/[\p{Cc}\p{Zl}\p{Zp}\u202a-\u202e\u2066-\u2069]+/gu, ' ').replace(/ +/g, ' ').trim()].slice(0, max).join('');
/* the message may have line breaks, but no empty lines */
const lines = (s, max) => [...(typeof s == 'string' ? s : '').split(/[\r\n]+/).map(l => clean(l, max)).filter(Boolean).join('\n')].slice(0, max).join('').trim();
const safe = f => async req => { try { return await f(req); } catch (e) { console.error(e); return reply({ error: 'server' }, 503); } };

export const GET = safe(async () => {
  const [all] = await redis(['LRANGE', KEY, 0, SHOWN - 1]);
  return reply(all.map(x => JSON.parse(x)));
});

export const POST = safe(async req => {
  /* only from our own page */
  let from = ''; try { from = new URL(req.headers.get('origin')).host; } catch {}
  if (from != req.headers.get('host')) return reply({ error: 'origin' }, 403);
  const raw = await req.text(); let b; try { b = raw.length < 4000 && JSON.parse(raw); } catch {}
  const e = { n: clean(b?.n, NAME) || 'Anonym', t: lines(b?.t, TEXT), d: Date.now() };
  if (!e.t) return reply({ error: 'empty' }, 400);
  /* against spam: a few entries per hour and visitor. The address is stored only as a hash and forgotten after an hour */
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim(), who = KEY + ':' + createHash('sha256').update(TOKEN + ip).digest('hex').slice(0, 24);
  const [, n] = await redis(['SET', who, 0, 'EX', 3600, 'NX'], ['INCR', who]);
  if (n > PER_HOUR) return reply({ error: 'many' }, 429);
  await redis(['LPUSH', KEY, JSON.stringify(e)]);
  return reply(e, 201);
});
