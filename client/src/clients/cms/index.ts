import { cmsAxiosClient } from './cmsAxiosClient';
import { ArticleListResponse } from './schemas/ArticleListResponse';
import { ArticleResponse } from './schemas/ArticleResponse';
import { cache } from 'react';

const getArticles = cache(async () => {
	const response = await cmsAxiosClient.get('/articles');
	const data = ArticleListResponse.parse(response.data);

	return data;
});

const getArticleBySlug = cache(async (slug: string) => {
	const response = await cmsAxiosClient.get(`/articles`, {
		params: {
			filters: {
				slug: {
					$eq: slug,
				},
			},
		},
	});
	if (response.data.data.length === 0) {
		throw new Error(`No article found with slug ${slug}`);
	}
	const data = ArticleResponse.parse(response.data.data[0]);

	return data;
});

export const cmsClient = { getArticles, getArticleBySlug };
