import { cms } from '@/clients/cms';
import { PostLivePreview } from './components/PostLivePreview';

export default async function Page({ params }: { params: { slug: string } }) {
	const post = await cms.posts.findUniqueBySlug(params.slug);

	return <PostLivePreview initialPostDocument={post} />;
}
