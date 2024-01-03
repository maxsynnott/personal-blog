import { cms } from '@/clients/cms';
import { Post } from './components/Post';

export default async function Page({ params }: { params: { slug: string } }) {
	const post = await cms.posts.findUniqueBySlug(params.slug);

	if (typeof post.author === 'number') {
		throw new Error('Post author is a number');
	}

	return <Post post={{ ...post, author: post.author }} />;
}

export async function generateStaticParams() {
	const { docs: posts } = await cms.posts.findMany({
		queryParams: { limit: '10000' },
	});

	return posts.map((post) => ({
		slug: post.slug,
	}));
}
