import { type RouteConfig, index, route } from '@react-router/dev/routes';

export default [
  index('routes/home.tsx'),
  route('contact-form', 'routes/contact-form.tsx'),
] satisfies RouteConfig;
