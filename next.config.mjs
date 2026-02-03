/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "tak-kinship-bkt.s3.us-west-2.amazonaws.com",
      },
    ],
  },
};

export default nextConfig;
