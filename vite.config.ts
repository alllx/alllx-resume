import {reactRouter} from '@react-router/dev/vite';
import tailwindcss from '@tailwindcss/vite';
import {defineConfig} from 'vite';
import {reactCompilerPreset} from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';

export default defineConfig(({command}) => ({
  base: command === 'build' ? '/alllx-resume/' : '/',
  plugins: [tailwindcss(), reactRouter(), babel({presets: [reactCompilerPreset()]})],
  resolve: {
    tsconfigPaths: true,
  },
}));
