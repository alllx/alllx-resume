import {experienceData} from './experienceData';

export function Experience() {
  return (
    <main className="flex w-full flex-col gap-8 dark:text-white">
      <section aria-labelledby="experience-heading">
        <h1
          id="experience-heading"
          className="mb-8 border-b border-gray-400 pb-1 text-2xl font-bold"
        >
          Experience
        </h1>

        <div className="space-y-10">
          {experienceData.entries.map((entry) => (
            <article
              key={`${entry.company}-${entry.period}`}
              className="grid gap-3 border-b border-gray-200 pb-8 last:border-0 dark:border-gray-800 md:grid-cols-[minmax(10rem,0.7fr)_2fr] md:gap-8 mb-8"
            >
              <div className="text-sm text-gray-600 dark:text-gray-400">
                <p className="font-semibold text-gray-900 dark:text-gray-100">{entry.company}</p>
                <p className="font-medium text-gray-900 dark:text-gray-100">{entry.period}</p>
                <p className="mt-1">{entry.location}</p>
              </div>

              <div className="min-w-0">
                <h2 className="text-lg font-semibold leading-snug">{entry.title}</h2>

                <div className="mt-3 text-sm">
                  <span className="font-medium text-gray-600 dark:text-gray-400">Projects:</span>{' '}
                  {entry.projects.join(', ')}
                </div>

                <h3 className="mt-4 text-sm font-semibold">Contributions</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                  {entry.contributions.map((contribution) => (
                    <li key={contribution}>{contribution}</li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
                  {entry.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full bg-gray-100 px-2.5 py-1 text-xs text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
