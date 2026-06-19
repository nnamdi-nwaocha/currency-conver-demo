import { Hono } from 'hono';
import { Variables } from './types';
import { logger } from './middleware/logger';
import { converterRoutes } from './routes/converter';
import { indexRoutes } from './routes/index';

const app = new Hono<{ Variables: Variables }>()

app.use('*', logger)

app.route('/', indexRoutes)
app.route('/api', converterRoutes)

export default app

