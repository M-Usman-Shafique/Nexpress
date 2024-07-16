const { withAtlasConfig } = require("@wpengine/atlas-next");

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Your existing Next.js config
  async rewrites() {
    return [
      {
        source: "/graphql",
        destination: "https://dev-nexpress.pantheonsite.io/graphql",
      },
    ];
  },
};

module.exports = withAtlasConfig(nextConfig);
