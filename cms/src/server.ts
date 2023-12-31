import express from 'express';
import payload from 'payload';

require('dotenv').config();
const app = express();

// Redirect root to Admin panel
app.get('/', (_, res) => {
	res.redirect('/admin');
});

const start = async () => {
	// Initialize Payload
	await payload.init({
		secret: process.env.PAYLOAD_SECRET,
		express: app,
		onInit: async () => {
			payload.logger.info(`Payload Admin URL: ${payload.getAdminURL()}`);
		},
	});

	app.get('/healthcheck', (req, res) => {
		res.status(200).send({ healthy: true });
	});

	// Add your own express routes here

	const port = process.env.PORT ?? 8080;
	app.listen(port, async () => {
		if (process.env.NODE_ENV === 'development') {
			console.log(`Listening on http://localhost:${port}`);
		}
	});
};

start();
