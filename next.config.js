/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: false,
    env: {
        PB_BACKEND_URL: process.env.PB_BACKEND_URL,
    },
    images: {
        domains: [
            "localhost",
            "n.visithcmc.vn",
            "old.visithcmc.vn",
            "visithcmc.vn",
        ],
    },
};

module.exports = nextConfig;
