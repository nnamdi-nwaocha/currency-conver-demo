import { createMiddleware } from 'hono/factory';
export const logger = createMiddleware(async (c, next) => {
    console.log(`... ${c.req.method} ${c.req.path}`);
    c.set('requestId', crypto.randomUUID());
    await next();
    console.log(`...${c.res.status}`)
})

