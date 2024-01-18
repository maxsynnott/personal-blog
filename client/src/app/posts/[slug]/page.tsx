import { cms } from '@/clients/cms';
import { RenderPost } from './components/RenderPost';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';

type Props = {
	params: { slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const post = await cms.posts.findUniqueBySlug(params.slug);
	if (!post) return {};

	const metadata: Metadata = post.meta;

	if (typeof post.author !== 'number') {
		metadata.creator = post.author.displayName;
	}

	return metadata;
}

export default async function Page({ params }: Props) {
	const post = await cms.posts.findUniqueBySlug(params.slug);

	if (!post) {
		notFound();
	}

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
