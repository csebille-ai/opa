import { defineConfig } from 'astro/config';
import md from '@astrojs/markdown-remark';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';

export default defineConfig({
  integrations: [
    md({
      remarkPlugins: [remarkGfm],
      rehypePlugins: [rehypeHighlight],
    }),
  ],
  site: 'http://localhost:4321',
});
