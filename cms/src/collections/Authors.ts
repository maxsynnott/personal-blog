import { CollectionConfig } from 'payload/types';
import { defaultAccess } from '../access/defaultAccess';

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
		...defaultAccess,
		// TODO: This should probably be tightened
		read: () => true,
	},
};

export default Authors;
