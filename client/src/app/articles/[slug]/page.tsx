import { cmsClient } from '@/clients/cms';
import { BlocksRenderer } from '@strapi/blocks-react-renderer';

const FALLBACK_CONTENT = [
	{
		type: 'paragraph',
		children: [{ text: 'No content' }],
	},
];

export default async function Page({ params }: { params: { slug: string } }) {
	const { attributes } = await cmsClient.getArticleBySlug(params.slug);

	return (
		<div>
			<h1>{attributes.title ?? 'No title'}</h1>
			<BlocksRenderer content={attributes.content ?? FALLBACK_CONTENT} />
		</div>
	);
}

export async function generateStaticParams() {
	const { data: articleResponses } = await cmsClient.getArticles();

	return articleResponses.map(({ attributes }) => ({
		slug: attributes.slug,
	}));
}
