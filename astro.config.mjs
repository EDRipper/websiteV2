import { defineConfig } from 'astro/config';

export default defineConfig({
	site: 'https://www.euans.life',
	trailingSlash: 'ignore',
	devToolbar: { enabled: false },
	build: { inlineStylesheets: 'auto' }
});
