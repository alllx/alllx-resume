import type {Config} from '@react-router/dev/config';

export default {
  basename: process.env.NODE_ENV === 'production' ? '/alllx-resume' : '/',
  ssr: false,
  prerender: ['/contact-form'],
} satisfies Config;
