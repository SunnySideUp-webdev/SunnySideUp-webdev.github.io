import type { NextConfig } from 'next'

/*
 * The site is published on GitHub Pages, which only serves static files:
 * - `output: 'export'` makes `npm run build` write the whole site to the `out/` folder.
 * - `trailingSlash` turns every page into `folder/index.html`, the layout GitHub Pages expects.
 * - Image optimization needs a server, so images are served as they are in `public/`.
 */
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
}

export default nextConfig
