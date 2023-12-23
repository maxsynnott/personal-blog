export default {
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
