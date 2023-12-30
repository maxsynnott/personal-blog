export default ({ env }) => {
	const pluginConfig: Record<string, any> = {
		healthcheck: {
			enabled: true,
			resolve: './src/plugins/healthcheck',
		},
		documentation: {
			enabled: true,
			config: {
				'x-strapi-config': {
					plugins: [],
				},
			},
		},
	};

	if (env('NODE_ENV') === 'production') {
		pluginConfig.upload = {
			config: {
				provider: 'cloudinary',
				providerOptions: {
					cloud_name: env('CLOUDINARY_CLOUD_NAME'),
					api_key: env('CLOUDINARY_API_KEY'),
					api_secret: env('CLOUDINARY_API_SECRET'),
				},
			},
		};
	}

	return pluginConfig;
};
