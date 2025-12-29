import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    turbopack: {
        rules: {
            '*.svg': {
                loaders: [
                    {
                        loader: '@svgr/webpack',
                        options: {
                            typescript: true,
                            ext: 'tsx',
                            svgoConfig: {
                                plugins: [
                                    {
                                        name: 'removeViewBox',
                                        active: false, // Giữ viewBox
                                    },
                                    {
                                        name: 'removeDimensions',
                                        active: true, // Xóa width/height hardcode
                                    },
                                ],
                            },
                            svgrOptions: {
                                typescript: true,
                                dimensions: false,
                                jsxRuntime: 'automatic',
                                icon: true,
                            },
                        },
                    },
                ],
                as: '*.tsx',
            },
        },
    },
};

export default nextConfig;
