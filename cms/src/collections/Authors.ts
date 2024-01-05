import { CollectionConfig } from 'payload/types';

const Authors: CollectionConfig = {
	slug: 'authors',
	admin: {
		useAsTitle: 'displayName',
	},
	fields: [
		{
			name: 'displayName',
			type: 'text',
			required: true,
		},
		{
			name: 'owner',
			type: 'relationship',
			relationTo: 'users',
			hasMany: false,
			required: true,
		},
		{
			name: 'avatar',
			type: 'upload',
			relationTo: 'media',
		},
	],
	access: {
		// TODO: This should probably be tightened
		read: () => true,
		create: ({ req }) => Boolean(req.user),
		delete: ({ req }) => Boolean(req.user),
	},
};

export default Authors;
