/** @type {import('next').NextConfig} */

// For GitHub Pages project sites the app is served from
// https://<user>.github.io/<repo>/ , so we need a basePath in production.
// Change this if you rename the repo or use a custom domain (then set to "").
const repo = "llamarist-valoni";
const isProd = process.env.NODE_ENV === "production";

const nextConfig = {
  reactStrictMode: true,
  output: "export", // static HTML export for GitHub Pages
  images: { unoptimized: true },
  basePath: isProd ? `/${repo}` : "",
  assetPrefix: isProd ? `/${repo}/` : "",
  trailingSlash: true,
};

export default nextConfig;
