import { getPublicEnvVar } from "../../utilities/getPublicEnvVar";

describe("when calling the healthcheck route", () => {
	it("should return a 200 status code", async () => {
		const endpoint = `${getPublicEnvVar(
			"PAYLOAD_PUBLIC_SERVER_BASE_URL",
		)}/healthcheck`;

		const response = await fetch(endpoint);

		expect(response.status).toBe(200);
	});
});
