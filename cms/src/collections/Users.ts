import { CollectionConfig } from 'payload/types';
import { requireAuthenticated } from '../middleware/requireAuthenticated';

const Users: CollectionConfig = {
	slug: 'users',
	auth: {
		disableLocalStrategy: true,
	},
	admin: {
		useAsTitle: 'email',
	},
	fields: [
		{
			name: 'email',
			type: 'email',
			required: true,
			unique: true,
			admin: {
				readOnly: true,
			},
			access: {
				update: () => false,
			},
		},
		{
			name: 'displayName',
			type: 'text',
			required: true,
		},
		{
			name: 'sub',
			type: 'text',
			required: true,
			unique: true,
			admin: {
				readOnly: true,
			},
			access: {
				update: () => false,
			},
		},
		{
			name: 'roles',
			type: 'select',
			hasMany: true,
			required: true,
			options: [
				{
					label: 'Admin',
					value: 'admin',
				},
				{ label: 'User', value: 'user' },
			],
			defaultValue: ['user'],
		},
	],
	endpoints: [
		{
			method: 'get',
			path: '/current',
			handler: [
				requireAuthenticated,
				async (req, res) => {
					res.json(req.user);
				},
			],
		},
	],
};

export default Users;
