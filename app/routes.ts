import {type RouteConfig, index, route} from '@react-router/dev/routes';

export default [
  index('Routes/Home.tsx'),
  route('contact-form', 'Routes/ContactForm.tsx'),
] satisfies RouteConfig;
