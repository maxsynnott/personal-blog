import { HeadingFeature, lexicalEditor } from '@payloadcms/richtext-lexical';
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
					];
				},
			}),
		},
		{
			name: 'author',
			type: 'relationship',
			relationTo: 'authors',
			hasMany: false,
			required: true,
		},
	],
	access: {
		read: ({ req }) => {
			// If there is a user logged in,
			// let them retrieve all documents
			if (req.user) return true;

			// If there is no user,
			// restrict the documents that are returned
			// to only those where `_status` is equal to `published`
			return {
				_status: {
					equals: 'published',
				},
			};
		},
	},
	hooks: {
		afterChange: [invalidateClientCacheHook],
		afterDelete: [invalidateClientCacheHook],
	},
	versions: {
		drafts: {
			autosave: true,
		},
	},
};

export default Posts;
