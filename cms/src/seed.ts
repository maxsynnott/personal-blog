import { Payload } from 'payload';

export const seed = async (payload: Payload) => {
	console.log('Seeding database...');

	await payload.create({
		collection: 'users',
		data: {
			email: 'admin@example.com',
			password: 'password',
		},
	});

	console.log('Database seeded!');
};
