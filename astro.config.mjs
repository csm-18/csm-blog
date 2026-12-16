// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
	site: 'https://csm-18.github.io',
	base: process.env.ASTRO_BASE_PATH || '/',
});
