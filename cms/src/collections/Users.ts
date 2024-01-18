import { CollectionConfig } from 'payload/types';
import { isAuthenticated } from '../access/isAuthenticated';
import { invalidateClientCacheHook } from '../hooks/invalidateClientCacheHook';

const Users: CollectionConfig = {
	slug: 'users',
	auth: true,
	admin: {
		useAsTitle: 'displayName',
	},
	fields: [
		{
			name: 'avatar',
			type: 'upload',
			relationTo: 'media',
		},
		{
			name: 'displayName',
			type: 'text',
			required: true,
		},
		{
			name: 'email',
			type: 'email',
			required: true,
			unique: true,
			access: {
				read: isAuthenticated,
			},
		},
	],
	access: {
		read: () => true,
	},
	hooks: {
		afterChange: [invalidateClientCacheHook],
		afterDelete: [invalidateClientCacheHook],
	},
};

export default Users;
