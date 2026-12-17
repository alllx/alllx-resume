import type {Route} from '../+types/root';
import {Experience} from '../Experience/Experience';

export function meta(_args: Route.MetaArgs) {
  return [
    {title: 'alllx resume - Experience'},
    {
      name: 'description',
      content: "Explore Alexander Yamkov's professional experience.",
    },
    {name: 'author', content: 'Alexander Yamkov'},
    {tagName: 'link', rel: 'author', href: 'https://github.com/alllx'},
  ];
}

export default function ExperienceRoute() {
  return <Experience />;
}
