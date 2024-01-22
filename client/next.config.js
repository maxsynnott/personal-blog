/** @type {import('next').NextConfig} */
const nextConfig = {
	productionBrowserSourceMaps: true,
	experimental: {
		typedRoutes: true,
	},
	// TODO: This is temporary and should be replaced with a proper image CDN
	images: {
		remotePatterns: [
			{
				hostname: '*',
			},
		],
	},
};

module.exports = nextConfig;
