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
			required: true,
		},
	],
	access: {
		// TODO: This should probably be tightened
		read: () => true,
	},
};

export default Authors;
