import type { Route } from './+types/home';

export function meta(_args: Route.MetaArgs) {
  return [
    { title: 'alllx portfolio' },
    { name: 'description', content: "Welcome to alllx's portfolio!" },
    { tagName: 'link', rel: 'author', href: 'https://github.com/alllx' },
    { name: 'author', content: 'Alexander Yamkov' },
  ];
}

export default function Home() {
  return (
    <main className="flex flex-1 w-full flex-col gap-12">
      <section className="dark:text-white">
        <header>
          <h2 className="mb-6 text-2xl font-bold border-b">Alexander Yamkov</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">Senior Front-End Developer</p>
        </header>
      </section>
      <section className="dark:text-white">
        <h2 className="mb-6 text-2xl font-bold border-b">SUMMARY:</h2>
        <p>
          I am a front-end developer experienced in building single-page web applications from
          scratch—from configuring build environments to writing unit and end-to-end tests. My
          expertise lies in engineering responsive and cross-browser layouts, developing and
          implementing new features, and maintaining robust unit and integration tests to ensure
          high-quality code.
        </p>
        <p>
          I am dedicated to crafting well-structured, maintainable code and intuitive user
          interfaces that deliver seamless user experiences. With proficiency in modern frameworks
          and tools, I focus on leveraging the latest technologies to drive innovation and
          excellence in front-end development.
        </p>
      </section>
    </main>
  );
}
