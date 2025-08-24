/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Add this line for static export
  trailingSlash: true, // Optional but helpful for Netlify
  images: {
    unoptimized: true // Required for static exports
  }
};

export default nextConfig;
