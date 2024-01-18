import { getPublicEnvVar } from '@/utilities/getPublicEnvVar';
import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
	return {
		rules: {
			userAgent: '*',
			disallow: '/',
		},
		sitemap: `${getPublicEnvVar(
			'NEXT_PUBLIC_CLIENT_BASE_URL'
		)}/sitemap.xml`,
	};
}
