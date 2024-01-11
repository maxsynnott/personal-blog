import { CollectionConfig } from 'payload/types';
import type { Strategy } from 'passport';
import { Auth0Strategy } from '../strategies/Auth0Strategy';
import { defaultAccess } from '../access/defaultAccess';
import { isAdmin } from '../access/isAdmin';

const Users: CollectionConfig = {
	slug: 'users',
	auth: {
		disableLocalStrategy: true,
		strategies: [
			{
				name: 'auth0',
				strategy: (payload) =>
					new Auth0Strategy(payload) as unknown as Strategy,
			},
		],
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
				async (req, res) => {
					res.json(req.user);
				},
			],
		},
	],
	access: {
		...defaultAccess,
		read: (args) => {
			const user = args.req.user;
			if (!user) return false;

			return {
				id: {
					equals: user.id,
				},
			};
		},
		admin: isAdmin,
	},
};

export default Users;
