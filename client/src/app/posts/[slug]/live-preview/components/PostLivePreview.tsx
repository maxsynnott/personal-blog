'use client';

import { PostDocument } from '@/schemas/cms/PostDocument';
import { useLivePreview } from '@payloadcms/live-preview-react';
import { Post } from '../../components/Post';
import { getPublicEnvVar } from '@/utilities/getPublicEnvVar';

type Props = {
	initialPostDocument: PostDocument;
};

export const PostLivePreview = ({ initialPostDocument }: Props) => {
	const { data: post } = useLivePreview<PostDocument>({
		initialData: initialPostDocument,
		serverURL: getPublicEnvVar('NEXT_PUBLIC_CMS_BASE_URL'),
	});

	return <Post post={post} />;
};
