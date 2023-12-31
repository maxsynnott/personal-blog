import { cmsClient } from '@/clients/cms';

const FALLBACK_CONTENT = '<p>No content</p>';

export default async function Page({ params }: { params: { slug: string } }) {
	const post = await cmsClient.getPostBySlug(params.slug);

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
	const { docs: posts } = await cmsClient.getPosts();

	return posts.map((post) => ({
		slug: post.slug,
	}));
}
