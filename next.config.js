// next.config.js
const { withAtlasConfig } = require("@wpengine/atlas-next");

const nextConfig = {
  async rewrites() {
    return [
      {
        source: "/graphql",
        destination: "https://dev-nexpress.pantheonsite.io/graphql",
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "dev-nexpress.pantheonsite.io",
      },
    ],
  },
};

module.exports = withAtlasConfig(nextConfig);
