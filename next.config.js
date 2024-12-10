// next.config.js
const { withAtlasConfig } = require("@wpengine/atlas-next");

const nextConfig = {
  async rewrites() {
    return [
      {
        source: "/graphql",
        destination: process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: process.env.NEXT_PUBLIC_WORDPRESS_HOSTNAME,
      },
    ],
  },
};

module.exports = withAtlasConfig(nextConfig);
