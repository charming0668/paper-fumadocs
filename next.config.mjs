import { createMDX } from 'fumadocs-mdx/next';
import { rehypeCode, rehypeCodeDefaultOptions } from 'fumadocs-core/mdx-plugins';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

const withMDX = createMDX({
  mdxOptions: {
    // Keep math away from Shiki: render KaTeX first, then highlight code.
    rehypeCodeOptions: false,
    remarkPlugins: [remarkMath],
    rehypePlugins: [
      rehypeKatex,
      [rehypeCode, rehypeCodeDefaultOptions],
    ],
  },
});

/** @type {import('next').NextConfig} */
const config = {
  output: 'export',
  basePath: '/paper-fumadocs',
  assetPrefix: '/paper-fumadocs',
  reactStrictMode: true,
  allowedDevOrigins: ['127.0.0.1', 'localhost'],
  images: {
    unoptimized: true,
  },
};

export default withMDX(config);
