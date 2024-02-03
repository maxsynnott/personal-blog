// TODO: This file is a mess and needs to be refactored

import path from "path";
import { Payload } from "payload";
import { Post } from "./payload-types";

const USER_EMAIL = "admin@example.com";
const DEFAULT_USER = {
	email: "admin@example.com",
	password: "password",
	displayName: "Max Synnott",
};

export const seed = async (payload: Payload) => {
	console.log("Seeding database...");

	let {
		docs: [avatarMedia],
	} = await payload.find({
		collection: "media",
		where: {
			filename: {
				contains: "example-avatar.jpg",
			},
		},
		pagination: false,
	});
	if (!avatarMedia) {
		avatarMedia = await payload.create({
			collection: "media",
			data: {
				alt: "doggo",
			},
			filePath: path.resolve(__dirname, "../example-avatar.jpg"),
		});
	}

	let {
		docs: [user],
	} = await payload.find({
		collection: "users",
		where: {
			email: {
				equals: USER_EMAIL,
			},
		},
		limit: 1,
	});
	if (!user) {
		user = await payload.create({
			collection: "users",
			data: {
				...DEFAULT_USER,
				avatar: avatarMedia.id,
			},
		});
	}

	const { docs: posts } = await payload.find({
		collection: "posts",
		pagination: false,
	});

	for (let i = 0; i < 10; i++) {
		if (!posts.find((post) => post.slug === `post-${i}`)) {
			const title = `Post ${i}`;
			const description = `Description ${i}`;

			const data: Partial<Post> = {
				title,
				description,
				slug: `post-${i}`,
				author: user.id as number,
				meta: {
					title,
					description,
				},
				_status: "published",
			};

			const newPost = await payload.create({
				collection: "posts",
				data,
			});
			posts.push(newPost);
		}
	}

	console.log("Database seeded!");
};
