import { PostLivePreview } from './components/PostLivePreview';
import { PostDocument } from '@/schemas/cms/PostDocument';

const dateString = new Date().toISOString();
const INITIAL_POST_DOCUMENT: Omit<PostDocument, 'slug'> = {
	id: -1,
	body: null,
	title: null,
	createdAt: dateString,
	updatedAt: dateString,
};

type Props = {
	params: {
		slug: string;
	};
};

export default async function Page({ params }: Props) {
	return (
		<PostLivePreview
			initialPostDocument={{
				...INITIAL_POST_DOCUMENT,
				slug: params.slug,
			}}
		/>
	);
}
