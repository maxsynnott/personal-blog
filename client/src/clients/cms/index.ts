import { PostDocumentListResponse } from '@/schemas/cms/PostDocumentListResponse';
import { cmsFetch } from './cmsFetch';

const getPosts = async () => {
	const tags = ['cms', 'posts'];

	const response = await cmsFetch('/posts', {
		next: { tags },
	});
	const postDocumentListResponse = PostDocumentListResponse.parse(response);

	return postDocumentListResponse;
};

const getPostBySlug = async (slug: string) => {
	const tags = ['cms', `posts/${slug}`];

	const response = await cmsFetch(
		{
			path: '/posts',
			queryParams: {
				where: { slug: { equals: slug } },
				limit: 1,
			},
		},
		{
			next: { tags },
		}
	);
	const postDocumentListResponse = PostDocumentListResponse.parse(response);
	if (postDocumentListResponse.docs.length !== 1) {
		throw new Error(
			`Expected 1 post, got ${postDocumentListResponse.docs.length}`
		);
	}
	const postDocument = postDocumentListResponse.docs[0];

	return postDocument;
};

export const cmsClient = {
	getPosts,
	getPostBySlug,
};
