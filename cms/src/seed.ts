import { Payload } from 'payload';

const ADMIN_EMAIL = 'admin@example.com';

export const seed = async (payload: Payload) => {
	console.log('Seeding database...');

	const { docs: users } = await payload.find({
		collection: 'users',
		where: {
			email: {
				equals: ADMIN_EMAIL,
			},
		},
		pagination: false,
	});
	if (users.length === 0) {
		await payload.create({
			collection: 'users',
			data: {
				email: ADMIN_EMAIL,
				password: 'password',
			},
		});
	}

	const { docs: posts } = await payload.find({
		collection: 'posts',
		where: {
			slug: {
				equals: 'post-1',
			},
		},
		pagination: false,
	});
	if (posts.length === 0) {
		await payload.create({
			collection: 'posts',
			data: {
				title: 'Post 1',
				slug: 'post-1',
				content: 'This is the first post!',
			},
		});
	}

	console.log('Database seeded!');
};
