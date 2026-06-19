import { Hono } from 'hono';
import { Variables } from '../types';


const RATES: Record<string, number> = {
  USD: 1,
  EUR: 0.94,
  GBP: 0.8,
  NGN: 1400,
  JPY: 149,
};
export const converterRoutes = new Hono<{ Variables: Variables }>();

converterRoutes.get('/rates', (c) => {
    const requestId = c.get('requestId')
    return c.json({
        requestId,
        rates: RATES
    })
});

converterRoutes.get('/convert/:from{[A-Z]{3}}/:to{[A-Z]{3}}/:amount?', (c) => {
  const from = c.req.param('from')
  const to = c.req.param('to')
  const amount = Number(c.req.param('amount') ?? 1)

  if (!RATES[from] || !RATES[to]) {
    return c.json({ error: 'Unsupported currency code' }, 400)
  }

  const result = (amount / RATES[from]) * RATES[to]
  return c.json({ from, to, amount, result })
});

converterRoutes.get('/history/*', (c) => {
  return c.json({ message: 'History feature is coming soon' })
});

