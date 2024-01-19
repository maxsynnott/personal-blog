import { initApp } from '../app';
import dotenv from 'dotenv';

const globalSetup = async () => {
	dotenv.config({ path: '.env.test' });

	const app = await initApp({ payloadSecret: 'test' });

	app.listen(process.env.TEST_PORT);
};

export default globalSetup;
