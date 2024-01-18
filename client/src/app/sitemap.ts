import { cms } from '@/clients/cms';
import { getPublicEnvVar } from '@/utilities/getPublicEnvVar';
import { MetadataRoute } from 'next';

const baseUrl = getPublicEnvVar('NEXT_PUBLIC_CLIENT_BASE_URL');
const timeNow = new Date();

const staticSitemap: MetadataRoute.Sitemap = [
	{
		url: baseUrl,
		lastModified: timeNow,
		changeFrequency: 'weekly',
		priority: 1,
	},
	{
		url: `${baseUrl}/posts`,
		lastModified: timeNow,
		changeFrequency: 'daily',
		priority: 1,
	},
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	// TODO: Implement pagination logic
	const posts = await cms.posts.findMany();

	const dynamicSitemap: MetadataRoute.Sitemap = posts.docs.map((post) => ({
		url: `${baseUrl}/posts/${post.slug}`,
		changeFrequency: 'weekly',
		lastModified: post.updatedAt,
	}));

	return [...staticSitemap, ...dynamicSitemap];
}
