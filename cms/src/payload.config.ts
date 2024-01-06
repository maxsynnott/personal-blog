import dotenv from 'dotenv';
dotenv.config();

import path from 'path';

import { payloadCloud } from '@payloadcms/plugin-cloud';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { buildConfig } from 'payload/config';

import Users from './collections/Users';
import Posts from './collections/Posts';
import { seed } from './seed';
import { lexicalEditor } from '@payloadcms/richtext-lexical';
import { healthcheckPlugin } from './plugins/healthcheck';
import { getPublicEnvVar } from './utilities/getPublicEnvVar';
import { viteBundler } from '@payloadcms/bundler-vite';
import { z } from 'zod';
import Media from './collections/Media';
import Authors from './collections/Authors';
import { getEnvVar } from './utilities/getEnvVar';
import cookieParser from 'cookie-parser';
import { auth0Middleware } from './middleware/auth0Middleware';
import { populateReqUser } from './middleware/populateReqUser';

export default buildConfig({
	admin: {
		user: Users.slug,
		bundler: viteBundler(),
		livePreview: {
			url: ({ documentInfo, data }) => {
				switch (documentInfo.slug) {
					case 'posts':
						const postSlug = z.string().parse(data.slug);
						return `${getPublicEnvVar(
							'PAYLOAD_PUBLIC_CLIENT_BASE_URL'
						)}/posts/${postSlug}/live-preview`;
					default:
						throw new Error(
							`Live preview not supported for ${documentInfo.slug}`
						);
				}
			},
			collections: ['posts'],
			breakpoints: [
				{
					label: 'Mobile',
					name: 'mobile',
					width: 375,
					height: 667,
				},
				{
					label: 'Tablet',
					name: 'tablet',
					width: 768,
					height: 1024,
				},
				{
					label: 'Desktop',
					name: 'desktop',
					width: 1440,
					height: 900,
				},
			],
		},
	},
	editor: lexicalEditor({}),
	collections: [Users, Posts, Media, Authors],
	typescript: {
		outputFile: path.resolve(__dirname, 'payload-types.ts'),
		declare: false,
	},
	graphQL: {
		schemaOutputFile: path.resolve(__dirname, 'generated-schema.graphql'),
	},
	plugins: [payloadCloud(), healthcheckPlugin()],
	db: postgresAdapter({
		pool: {
			connectionString: process.env.DATABASE_URI,
		},
	}),
	onInit: async (payload) => {
		if (process.env.PAYLOAD_SEED === 'true') {
			await seed(payload);
		}
	},
	cors: [
		getPublicEnvVar('PAYLOAD_PUBLIC_CLIENT_BASE_URL'),
		getPublicEnvVar('PAYLOAD_PUBLIC_SERVER_BASE_URL'),
	],
	csrf: [
		getPublicEnvVar('PAYLOAD_PUBLIC_CLIENT_BASE_URL'),
		getPublicEnvVar('PAYLOAD_PUBLIC_SERVER_BASE_URL'),
	],
	express: {
		preMiddleware: [
			cookieParser(getEnvVar('PAYLOAD_SECRET')),
			auth0Middleware,
			populateReqUser,
		],
	},
});
