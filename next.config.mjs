/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static HTML export, deployed to GitHub Pages (custom domain dsneedy.com).
  output: "export",
  // Static export has no image optimizer; scripts/optimize-images.mjs pre-sizes images.
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
