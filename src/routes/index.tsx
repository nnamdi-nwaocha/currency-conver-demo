import { Hono } from 'hono'
import { jsxRenderer } from 'hono/jsx-renderer'
import { Home } from '../views/Home'

export const indexRoutes = new Hono()

indexRoutes.use(jsxRenderer())

indexRoutes.get('/', (c) => {
  return c.render(<Home />);
})

