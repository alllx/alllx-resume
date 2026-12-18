export function Home() {
  return (
    <main className="flex flex-1 w-full flex-col gap-12">
      <section className="dark:text-white">
        <header className="border-b-gray-400 border-b-2 pb-1">
          <h1 className="mb-3 text-2xl font-bold">Alexander Yamkov</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Sarasota, FL
            <span className="text-gray-400"> | </span>
            <a
              className="hover:text-blue-600 dark:text-white dark:hover:text-blue-400"
              href="https://linkedin.com/in/yamkov"
              target="_blank"
              rel="noopener noreferrer"
            >
              linkedin.com/in/yamkov
            </a>
            <span className="text-gray-400"> | </span>
            <a
              className="hover:text-blue-600 dark:text-white dark:hover:text-blue-400"
              href="https://github.com/alllx"
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/alllx
            </a>
          </p>
        </header>
      </section>
      <section className="dark:text-white">
        <h2 className="mb-6 text-2xl font-bold border-b border-b-gray-400 pb-1">position</h2>
        <p className="text-lg">Senior Frontend Engineer</p>
      </section>
      <section className="dark:text-white">
        <h2 className="mb-6 text-2xl font-bold border-b border-b-gray-400 pb-1">summary</h2>
        <p>
          I am a frontend engineer experienced in building single-page web applications from
          scratch—from configuring build environments to writing unit and end-to-end tests. My
          expertise lies in engineering responsive, cross-browser layouts, implementing new
          features, and maintaining robust unit and integration tests to ensure high-quality code.
        </p>
        <p>
          I am dedicated to crafting well-structured, maintainable code and intuitive user
          interfaces that deliver seamless user experiences. With proficiency in modern frameworks
          and tools, I leverage AI-augmented development workflows to ship production-ready features
          faster—using LLMs to streamline boilerplate, debugging, and test generation without
          compromising code maintainability or performance.
        </p>
      </section>
    </main>
  );
}
