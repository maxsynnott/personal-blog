import { cms } from '@/clients/cms';
import { RenderPost } from './components/RenderPost';

export default async function Page({ params }: { params: { slug: string } }) {
	const post = await cms.posts.findUniqueBySlug(params.slug);

	return <RenderPost post={post} />;
}

export async function generateStaticParams() {
	const { docs: posts } = await cms.posts.findMany({
		queryParams: { limit: '10000' },
	});

	return posts.map((post) => ({
		slug: post.slug,
	}));
}
