import { cms } from '@/clients/cms';
import { PostBody } from './components/PostBody';
import { PostHeader } from './components/PostHeader';

const DEFAULT_TITLE = 'No title';
const DEFAULT_BODY_HTML = '<p>No content</p>';

export default async function Page({ params }: { params: { slug: string } }) {
	const post = await cms.posts.findUniqueBySlug(params.slug);

	return (
		<div>
			<PostHeader title={post.title ?? DEFAULT_TITLE} />
			<PostBody html={post.bodyHtml ?? DEFAULT_BODY_HTML} />
		</div>
	);
}

export async function generateStaticParams() {
	const { docs: posts } = await cms.posts.findMany({
		queryParams: { limit: '10000' },
	});

	return posts.map((post) => ({
		slug: post.slug,
	}));
}
