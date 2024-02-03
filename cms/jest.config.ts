import type { Config } from "jest";

const config: Config = {
	verbose: true,
	testEnvironment: "node",
	globalSetup: "<rootDir>/src/test/globalSetup.ts",
	roots: ["<rootDir>/src/test/"],
};

export default config;
