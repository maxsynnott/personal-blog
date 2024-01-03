import { PostLivePreview } from './components/PostLivePreview';

type Props = {
	params: {
		slug: string;
	};
};

export default async function Page({ params }: Props) {
	return <PostLivePreview />;
}
