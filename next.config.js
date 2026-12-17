/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // The robot control server used to have its own page. It is now a section of the arm project's page.
      {
        source: '/projects/robot-control-server',
        destination: '/projects/arm-motion-control#robot-server',
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
