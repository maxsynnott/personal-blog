import { PostDocumentListResponse } from '@/schemas/cms/PostDocumentListResponse';
import { cmsFetch } from './cmsFetch';
import { FindManyQueryParams } from '@/types/types';
import { PostDocument } from '@/schemas/cms/PostDocument';

type FindManyOptions = {
	queryParams?: FindManyQueryParams<'posts'>;
	tags?: string[];
};

const findMany = async (options: FindManyOptions = {}) => {
	const tags = options.tags ?? ['cms', 'posts'];

	const response = await cmsFetch(
		{ path: '/posts', queryParams: options.queryParams },
		{
			next: { tags },
		},
	);
	const postDocumentListResponse = PostDocumentListResponse.parse(response);

	return postDocumentListResponse;
};

const findUniqueBySlug = async (slug: string) => {
	const tags = ['cms', `posts/${slug}`];

	const postDocumentListResponse = await findMany({
		queryParams: {
			where: { slug: { equals: slug } },
			limit: '1',
		},
		tags,
	});

	if (postDocumentListResponse.docs.length === 0) {
		return null;
	}
	const postDocument = postDocumentListResponse.docs[0];

	return postDocument;
};

export const posts = {
	findMany,
	findUniqueBySlug,
};
