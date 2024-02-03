import { GeneratedTypes, Payload } from "payload";
import { Endpoint, PayloadHandler, Plugin } from "payload/config";

type HealthcheckPluginOptions = Partial<
	Pick<Endpoint, "root" | "method" | "path" | "handler">
> & { enabled?: boolean };

const DEFAULT_HANDLER: PayloadHandler = (req, res) => {
	res.json({ healthy: true });
};

export const healthcheckPlugin = ({
	enabled = true,
	root = true,
	method = "get",
	path = "/healthcheck",
	handler = DEFAULT_HANDLER,
}: HealthcheckPluginOptions = {}): Plugin => {
	if (!enabled) return (incomingConfig) => incomingConfig;

	return (incomingConfig) => {
		const config = { ...incomingConfig };

		const healthcheckEndpoint: Endpoint = {
			method,
			root,
			path,
			handler,
		};

		config.endpoints = [...(config.endpoints ?? []), healthcheckEndpoint];

		return config;
	};
};
