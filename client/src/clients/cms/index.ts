import { cmsFetch } from './cmsFetch';
import { ArticleListResponse } from './schemas/ArticleListResponse';
import { cache } from 'react';

const getArticles = cache(async () => {
	const tags = ['cms', 'articles'];

	const response = await cmsFetch('/articles', {
		next: { tags },
	});
	const articleListResponse = ArticleListResponse.parse(response);

	return articleListResponse;
});

const getArticleBySlug = cache(async (slug: string) => {
	const tags = ['cms', `articles/${slug}`];

	const response = await cmsFetch(
		{
			path: '/articles',
			queryParams: { filters: { slug: { $eq: slug } } },
		},
		{
			next: { tags },
		}
	);
	const articleListResponse = ArticleListResponse.parse(response);
	if (articleListResponse.data.length !== 1) {
		throw new Error(
			`Expected 1 article, got ${articleListResponse.data.length}`
		);
	}
	const articleResponse = articleListResponse.data[0];

	return articleResponse;
});

export const cmsClient = { getArticles, getArticleBySlug };
