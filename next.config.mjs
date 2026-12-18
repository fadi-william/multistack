import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  // Static HTML export for GitHub Pages.
  output: 'export',
  // Serve /docs/basics/ as /docs/basics/index.html, matching the old MkDocs URLs.
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default withMDX(config);
