import { index, route, type RouteConfig } from '@react-router/dev/routes'

export default [
  index('routes/self-analysis.tsx'),
  route('goals', 'routes/goals.tsx'),
  route('portfolio', 'routes/portfolio.tsx'),
  route('roadmap', 'routes/roadmap.tsx'),
  route('future', 'routes/future.tsx'),
  route('*', 'routes/not-found.tsx'),
] satisfies RouteConfig
