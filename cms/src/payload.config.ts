import path from 'path';

import { payloadCloud } from '@payloadcms/plugin-cloud';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { webpackBundler } from '@payloadcms/bundler-webpack';
import { buildConfig } from 'payload/config';

import Users from './collections/Users';
import Posts from './collections/Posts';
import { CollectionConfig } from 'payload/types';
import { seed } from './seed';
import {
	HTMLConverterFeature,
	lexicalEditor,
} from '@payloadcms/richtext-lexical';
import { healthcheckPlugin } from './plugins/healthcheck';

const collections: CollectionConfig[] = [Users, Posts];

export default buildConfig({
	admin: {
		user: Users.slug,
		bundler: webpackBundler(),
	},
	editor: lexicalEditor({
		features: ({ defaultFeatures }) => [
			...defaultFeatures,
			HTMLConverterFeature({}),
		],
	}),
	collections,
	typescript: {
		outputFile: path.resolve(__dirname, 'payload-types.ts'),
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
});
