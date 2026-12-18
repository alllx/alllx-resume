import type {Route} from '../+types/root';
import {ContactForm} from '../ContactForm/ContactForm';

export function meta(_args: Route.MetaArgs) {
  return [
    {title: 'alllx resume - Contact'},
    {
      name: 'description',
      content: 'Example of the contact form',
    },
    {name: 'author', content: 'Alexander Yamkov'},
    {tagName: 'link', rel: 'author', href: 'https://github.com/alllx'},
  ];
}

export default function ContactRoute() {
  return <ContactForm />;
}
