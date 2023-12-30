import { CollectionConfig } from 'payload/types';

const Posts: CollectionConfig = {
	slug: 'posts',
	admin: {
		useAsTitle: 'title',
	},
	fields: [
		{ name: 'slug', type: 'text', required: true },
		{
			name: 'title',
			type: 'text',
		},
		{
			name: 'body',
			type: 'richText',
		},
	],
};

export default Posts;
