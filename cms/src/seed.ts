// TODO: This file is a mess and needs to be refactored

import { Payload } from 'payload';
import path from 'path';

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
		const newUser = await payload.create({
			collection: 'users',
			data: {
				email: ADMIN_EMAIL,
				password: 'password',
			},
		});
		users.push(newUser);
	}

	const { docs: media } = await payload.find({
		collection: 'media',
		where: {
			filename: {
				equals: 'example-avatar.jpg',
			},
		},
		pagination: false,
	});
	if (media.length === 0) {
		const newMedia = await payload.create({
			collection: 'media',
			data: {
				alt: 'doggo',
			},
			filePath: path.resolve(__dirname, '../example-avatar.jpg'),
		});
		media.push(newMedia);
	}

	const { docs: authors } = await payload.find({
		collection: 'authors',
		where: {
			displayName: {
				equals: 'Doggo',
			},
		},
		pagination: false,
	});
	if (authors.length === 0) {
		const newAuthor = await payload.create({
			collection: 'authors',
			data: {
				displayName: 'Doggo',
				owner: users[0].id,
				avatar: media[0].id,
			},
		});
		authors.push(newAuthor);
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
		const newPost = await payload.create({
			collection: 'posts',
			data: {
				title: 'Post 1',
				slug: 'post-1',
				content: 'This is the first post!',
				author: authors[0].id,
				_status: 'published',
			},
			draft: false,
		});
		posts.push(newPost);
	}

	console.log('Database seeded!');
};
