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
      // The kitchen helper had its own page for a short while. It is now a section of the arm project's page too.
      {
        source: '/projects/kitchen-helper',
        destination: '/projects/arm-motion-control#kitchen-helper',
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
