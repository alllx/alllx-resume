import {Home} from '../Home/Home';
import type {Route} from '../+types/root';

export function meta(_args: Route.MetaArgs) {
  return [
    {title: 'alllx resume'},
    {name: 'description', content: "Welcome to alllx's resume!"},
    {tagName: 'link', rel: 'author', href: 'https://github.com/alllx'},
    {name: 'author', content: 'Alexander Yamkov'},
  ];
}

export default function HomeRoute() {
  return <Home />;
}
