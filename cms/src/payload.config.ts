import path from "path";
import dotenv from "dotenv";
import { getEnvVar } from "./utilities/getEnvVar";

const nodeEnv = getEnvVar("NODE_ENV", false);
if (nodeEnv !== "production") {
	const envFileName = nodeEnv === "test" ? ".env.test" : ".env";
	const envFilePath = path.join(__dirname, "..", envFileName);
	dotenv.config({
		path: envFilePath,
		debug: nodeEnv === "test" || undefined,
	});
}

// This is needed here as well it is run on client side
import { validatePublicEnvVars } from "./utilities/validatePublicEnvVars";
validatePublicEnvVars();

import { postgresAdapter } from "@payloadcms/db-postgres";
import { buildConfig } from "payload/config";
import { getPublicEnvVar } from "./utilities/getPublicEnvVar";

import { viteBundler } from "@payloadcms/bundler-vite";
import seoPlugin from "@payloadcms/plugin-seo";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { z } from "zod";
import Media from "./collections/Media";
import Posts from "./collections/Posts";
import Users from "./collections/Users";
import { LEXICAL_EDITOR_DEFAULT_CONFIG } from "./constants";
import { healthcheckPlugin } from "./plugins/healthcheck";
import { seed } from "./seed";

export default buildConfig({
	admin: {
		autoLogin:
			getPublicEnvVar("PAYLOAD_PUBLIC_ENABLE_AUTOLOGIN", false) === "true"
				? {
						email: "admin@example.com",
						password: "password",
						prefillOnly: true,
				  }
				: false,
		user: Users.slug,
		bundler: viteBundler(),
		livePreview: {
			url: ({ documentInfo, data }) => {
				switch (documentInfo.slug) {
					case "posts": {
						const postSlug = z.string().parse(data.slug);
						return `${getPublicEnvVar(
							"PAYLOAD_PUBLIC_CLIENT_BASE_URL",
						)}/posts/${postSlug}/live-preview`;
					}
					default: {
						throw new Error(
							`Live preview not supported for ${documentInfo.slug}`,
						);
					}
				}
			},
			collections: ["posts"],
			breakpoints: [
				{
					label: "Mobile",
					name: "mobile",
					width: 375,
					height: 667,
				},
				{
					label: "Tablet",
					name: "tablet",
					width: 768,
					height: 1024,
				},
				{
					label: "Desktop",
					name: "desktop",
					width: 1440,
					height: 900,
				},
			],
		},
	},
	editor: lexicalEditor(LEXICAL_EDITOR_DEFAULT_CONFIG),
	collections: [Users, Posts, Media],
	typescript: {
		outputFile: path.resolve(__dirname, "payload-types.ts"),
		declare: false,
	},
	plugins: [
		healthcheckPlugin(),
		seoPlugin({
			tabbedUI: true,
			collections: ["posts"],
			generateTitle: ({ doc }) => {
				// @ts-ignore
				const title = z.string().parse(doc.title?.value);
				return title;
			},
			generateDescription: ({ doc }) => {
				// @ts-ignore
				const description = z.string().parse(doc.description?.value);
				return description;
			},
			generateURL: ({ doc }) => {
				// @ts-ignore
				const slug = z.string().parse(doc.slug?.value);
				return `${getPublicEnvVar(
					"PAYLOAD_PUBLIC_CLIENT_BASE_URL",
				)}/posts/${slug}`;
			},
			interfaceName: "SeoMetadata",
		}),
	],
	db: postgresAdapter({
		pool: {
			// This unfortunately runs client side and therefore it is required to not throw when this is empty
			connectionString: getEnvVar("DATABASE_URI", false),
		},
	}),
	onInit: async (payload) => {
		if (getEnvVar("PAYLOAD_SEED", false) === "true") {
			await seed(payload);
		}
	},
	cors: [
		getPublicEnvVar("PAYLOAD_PUBLIC_CLIENT_BASE_URL"),
		getPublicEnvVar("PAYLOAD_PUBLIC_SERVER_BASE_URL"),
	],
	csrf: [
		getPublicEnvVar("PAYLOAD_PUBLIC_CLIENT_BASE_URL"),
		getPublicEnvVar("PAYLOAD_PUBLIC_SERVER_BASE_URL"),
	],
	express: {
		preMiddleware: [],
		postMiddleware: [],
	},
	endpoints: [
		{
			method: "get",
			path: "/",
			handler: (req, res) => {
				res.redirect("/admin");
			},
			root: true,
		},
	],
});
