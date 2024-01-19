import dotenv from 'dotenv';
dotenv.config();

import { getEnvVar } from './utilities/getEnvVar';
import { initApp } from './app';

const start = async () => {
	const app = await initApp({ payloadSecret: getEnvVar('PAYLOAD_SECRET') });

	const port = process.env.PORT ?? 8080;
	app.listen(port, async () => {
		if (getEnvVar('NODE_ENV') === 'development') {
			console.log(`Listening on http://localhost:${port}`);
		}
	});
};

start();
