import { Payload } from 'payload';

const ADMIN_EMAIL = 'admin@example.com';

export const seed = async (payload: Payload) => {
	console.log('Seeding database...');

	const users = await payload.find({
		collection: 'users',
		where: {
			email: {
				equals: ADMIN_EMAIL,
			},
		},
	});
	if (users.docs.length === 0) {
		await payload.create({
			collection: 'users',
			data: {
				email: ADMIN_EMAIL,
				password: 'password',
			},
		});
	}

	console.log('Database seeded!');
};
