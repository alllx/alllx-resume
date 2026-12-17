import {cp, readdir, rm} from 'node:fs/promises';
import {resolve} from 'node:path';
import type {Config} from '@react-router/dev/config';

export default {
  basename: process.env.NODE_ENV === 'production' ? '/alllx-resume' : '/',
  ssr: false,
  prerender: ['/experience', '/contact-form'],
  buildEnd: async ({reactRouterConfig, viteConfig}) => {
    const basename = reactRouterConfig.basename.replace(/^\/+|\/+$/g, '');
    if (!basename) return;

    const clientDirectory = resolve(
      viteConfig.root,
      reactRouterConfig.buildDirectory,
      'client',
    );
    const prerenderedDirectory = resolve(clientDirectory, basename);
    const entries = await readdir(prerenderedDirectory);

    await Promise.all(
      entries.map((entry) =>
        cp(
          resolve(prerenderedDirectory, entry),
          resolve(clientDirectory, entry),
          {recursive: true, force: true},
        ),
      ),
    );
    await rm(prerenderedDirectory, {recursive: true});
  },
} satisfies Config;
