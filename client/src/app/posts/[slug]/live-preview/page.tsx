import { cms } from '@/clients/cms';
import { PostLivePreview } from './components/PostLivePreview';

type Props = {
	params: {
		slug: string;
	};
};

export default async function Page({ params }: Props) {
	const post = await cms.posts.findUniqueBySlug(params.slug);

	return <PostLivePreview initialPostDocument={post ?? undefined} />;
}
