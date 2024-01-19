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

	// || is intentionally used over ?? here so that an empty string will default
	const metadata: Metadata = {
		title: post.meta.title?.trim() || post.title,
		description: post.meta.description?.trim() || post.description,
	};

	if (typeof post.author !== 'number') {
		metadata.authors = [{ name: post.author.displayName }];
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
