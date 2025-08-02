    // my-portfolio-app/next.config.mjs
    /** @type {import('next').NextConfig} */
    const nextConfig = {
      reactStrictMode: true,
      images: {
        remotePatterns: [
          {
            protocol: 'http',
            hostname: '127.0.0.1',
            port: '8000', // <--- PASTIKAN PORT INI BENAR
            pathname: '/storage/**',
          },
          {
            protocol: 'http',
            hostname: 'localhost',
            port: '8000', // <--- PASTIKAN PORT INI BENAR
            pathname: '/storage/**',
          },
          {
            protocol: 'https',
            hostname: 'placehold.co',
            port: '',
            pathname: '/**',
          },
        ],
        dangerouslyAllowSVG: true,
        contentDispositionType: 'attachment',
        contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
      },
    };

    export default nextConfig;
    