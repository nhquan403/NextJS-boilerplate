import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    /* config options here */
    optimizeFonts: false,
    reactStrictMode: false,
    env: {
        NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    },
    webpack: (config) => {
        config.module.rules.push({
            test: /\.svg$/,
            issuer: { and: [/\.(js|ts)x?$/] }, // For both .js(x) and .ts(x) files
            use: ['@svgr/webpack'],
        });

        return config;
    },
    rewrites: async () => [
        {
            source: '/sitemap.xml',
            destination: '/sitemap',
        },
        {
            source: '/sitemap_:page.xml',
            destination: '/sitemap/:page',
        },
    ],
};

export default nextConfig;
