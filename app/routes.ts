import {type RouteConfig, index, route} from '@react-router/dev/routes';

export default [
  index('Routes/Home.tsx'),
  route('experience', 'Routes/Experience.tsx'),
  route('contact-form', 'Routes/ContactForm.tsx'),
] satisfies RouteConfig;
