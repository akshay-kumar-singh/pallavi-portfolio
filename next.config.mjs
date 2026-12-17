/** @type {import('next').NextConfig} */
const nextConfig = {
  // A plain static site: `npm run build` writes it to `out/`, which Netlify serves as is.
  output: "export",
  // Static hosting has no image server, so images are served as they are.
  images: { unoptimized: true },
};

export default nextConfig;
