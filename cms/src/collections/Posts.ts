import {
	HTMLConverterFeature,
	HeadingFeature,
	lexicalEditor,
	lexicalHTML,
} from '@payloadcms/richtext-lexical';
import { CollectionConfig } from 'payload/types';
import { invalidateClientCacheHook } from '../hooks/invalidateClientCacheHook';

const Posts: CollectionConfig = {
	slug: 'posts',
	admin: {
		useAsTitle: 'title',
	},
	fields: [
		{ name: 'slug', type: 'text', required: true, unique: true },
		{
			name: 'title',
			type: 'text',
		},
		{
			name: 'body',
			type: 'richText',
			editor: lexicalEditor({
				features: ({ defaultFeatures }) => {
					return [
						...defaultFeatures,
						// Disabled h1
						HeadingFeature({
							enabledHeadingSizes: ['h2', 'h3', 'h4', 'h5', 'h6'],
						}),
						HTMLConverterFeature({}),
					];
				},
			}),
		},
		lexicalHTML('body', { name: 'bodyHtml' }),
	],
	access: {
		read: () => true,
	},
	hooks: {
		afterChange: [invalidateClientCacheHook],
		afterDelete: [invalidateClientCacheHook],
	},
};

export default Posts;
