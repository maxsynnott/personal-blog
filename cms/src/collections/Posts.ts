import { lexicalHTML } from '@payloadcms/richtext-lexical';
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
