module.exports = {
	config: {
		enabled: true,
		auth: false,
	},
	routes: [
		{
			method: 'ALL',
			path: '/',
			handler: [
				(ctx) => {
					ctx.body = {
						status: 'OK',
					};
				},
			],
			config: {
				auth: false,
			},
		},
	],
};
