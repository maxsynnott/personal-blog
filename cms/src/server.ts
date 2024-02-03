import dotenv from "dotenv";
dotenv.config();

import { initApp } from "./app";
import { getEnvVar } from "./utilities/getEnvVar";

const start = async () => {
	const app = await initApp({ payloadSecret: getEnvVar("PAYLOAD_SECRET") });

	const port = process.env.PORT ?? 8080;
	app.listen(port, async () => {
		if (getEnvVar("NODE_ENV") === "development") {
			console.log(`Listening on http://localhost:${port}`);
		}
	});
};

start();
