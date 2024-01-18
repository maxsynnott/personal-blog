import { lexicalEditor } from '@payloadcms/richtext-lexical';
import { CollectionConfig } from 'payload/types';
import { invalidateClientCacheHook } from '../hooks/invalidateClientCacheHook';
import { LEXICAL_EDITOR_DEFAULT_CONFIG } from '../constants';
import { User } from 'payload/auth';

const Posts: CollectionConfig = {
	slug: 'posts',
	admin: {
		useAsTitle: 'title',
	},
	fields: [
		{
			name: 'author',
			type: 'relationship',
			relationTo: 'users',
			hasMany: false,
			required: true,
			defaultValue: ({ user }: { user?: User }) => user?.id ?? null,
		},
		{ name: 'slug', type: 'text', required: true, unique: true },
		{
			name: 'title',
			type: 'text',
			required: true,
			defaultValue: 'Default title',
		},
		{
			name: 'description',
			type: 'textarea',
			required: true,
			defaultValue: 'Default description',
		},
		{
			name: 'body',
			type: 'richText',
			editor: lexicalEditor(LEXICAL_EDITOR_DEFAULT_CONFIG),
		},
	],
	access: {
		read: (args) => {
			if (args.req.user) return true;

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
