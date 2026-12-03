import { defineConfig } from 'fumadocs-mdx/config';
import { rehypeCode, rehypeCodeDefaultOptions } from 'fumadocs-core/mdx-plugins';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
  mdxOptions: {
    // Run KaTeX before Fumadocs' code highlighter so display math is not
    // treated as a Shiki code block. Re-add the highlighter afterwards.
    rehypeCodeOptions: false,
    remarkPlugins: [remarkMath],
    rehypePlugins: [
      rehypeKatex,
      [rehypeCode, rehypeCodeDefaultOptions],
    ],
  },
});
