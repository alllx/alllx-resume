import type { Route } from '../+types/root';
import { ContactForm } from '../contact-form/contact-form';

export function meta(_args: Route.MetaArgs) {
  return [
    { title: 'alllx portfolio - Contact Form' },
    {
      name: 'description',
      content: 'Have questions or want to get in touch? Fill out the contact form below!',
    },
    { name: 'author', content: 'Alexander Yamkov' },
    { tagName: 'link', rel: 'author', href: 'https://github.com/alllx' },
  ];
}

export default function ContactFormRoute() {
  return <ContactForm />;
}
