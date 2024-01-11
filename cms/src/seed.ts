// TODO: This file is a mess and needs to be refactored

import { Payload } from 'payload';
import path from 'path';

const USER_EMAIL = 'admin@example.com';
const DEFAULT_USER = {
	email: USER_EMAIL,
	displayName: 'Admin',
	password: 'password',
};

export const seed = async (payload: Payload) => {
	console.log('Seeding database...');

	let {
		docs: [avatarMedia],
	} = await payload.find({
		collection: 'media',
		where: {
			filename: {
				contains: 'example-avatar.jpg',
			},
		},
		pagination: false,
	});
	if (!avatarMedia) {
		avatarMedia = await payload.create({
			collection: 'media',
			data: {
				alt: 'doggo',
			},
			filePath: path.resolve(__dirname, '../example-avatar.jpg'),
		});
	}

	let {
		docs: [user],
	} = await payload.find({
		collection: 'users',
		where: {
			email: {
				equals: USER_EMAIL,
			},
		},
		limit: 1,
	});
	if (!user) {
		user = await payload.create({
			collection: 'users',
			data: {
				...DEFAULT_USER,
				avatar: avatarMedia.id,
			},
		});
	}

	const { docs: posts } = await payload.find({
		collection: 'posts',
		pagination: false,
	});

	for (let i = 0; i < 10; i++) {
		if (!posts.find((post) => post.slug === `post-${i}`)) {
			const newPost = await payload.create({
				collection: 'posts',
				data: {
					title: `Post ${i}`,
					slug: `post-${i}`,
					author: user.id,
					_status: 'published',
				},
				draft: false,
			});
			posts.push(newPost);
		}
	}

	console.log('Database seeded!');
};
