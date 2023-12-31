import { cms } from '@/clients/cms';

const FALLBACK_CONTENT = '<p>No content</p>';

export default async function Page({ params }: { params: { slug: string } }) {
	const post = await cms.posts.findUniqueBySlug(params.slug);

	return (
		<div>
			<h1>{post.title ?? 'No title'}</h1>
			<div
				dangerouslySetInnerHTML={{
					__html: post.bodyHtml ?? FALLBACK_CONTENT,
				}}
			/>
		</div>
	);
}

export async function generateStaticParams() {
	// TODO: Implement pagination logic
	const { docs: posts } = await cms.posts.findMany();

	return posts.map((post) => ({
		slug: post.slug,
	}));
}
