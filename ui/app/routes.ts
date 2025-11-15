import {
  type RouteConfig,
  index,
  route,
  layout,
} from '@react-router/dev/routes'

export default [
  layout('routes/layout.tsx', [
    index('routes/home.tsx'),
    route('books', 'routes/books/_.tsx', [
      index('routes/books/index.tsx'),
      route('new', 'routes/books/new.tsx'),
    ]),
    route('members', 'routes/members/_.tsx', [
      index('routes/members/index.tsx'),
      route('new', 'routes/members/new.tsx')
    ]),
    route('loans', 'routes/loans/_.tsx', [
      index('routes/loans/index.tsx'),
      route('new', 'routes/loans/new.tsx')
    ]),
    route('*', 'routes/not_found.tsx'),
  ]),
] satisfies RouteConfig
