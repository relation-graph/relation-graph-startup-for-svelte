import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

export default defineConfig({
  plugins: [svelte()],
  server: {
    port: 3000,
    allowedHosts: true
  },
  preview: {
    port: 3000,
    allowedHosts: true
  }
});
