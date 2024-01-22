/** @type {import('next').NextConfig} */
const nextConfig = {
	productionBrowserSourceMaps: true,
	experimental: {
		typedRoutes: true,
	},
};

module.exports = nextConfig;
