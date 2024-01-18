'use client';

import { PostDocument } from '@/schemas/cms/PostDocument';
import { useLivePreview } from '@payloadcms/live-preview-react';
import { getPublicEnvVar } from '@/utilities/getPublicEnvVar';
import { RenderPost } from '../../components/RenderPost';

type Props = {
	initialPostDocument?: Omit<PostDocument, 'id'>;
};

export const PostLivePreview = ({ initialPostDocument }: Props) => {
	const { data: post } = useLivePreview({
		initialData: initialPostDocument,
		serverURL: getPublicEnvVar('NEXT_PUBLIC_CMS_BASE_URL'),
	});

	const parseResult = PostDocument.omit({ id: true }).safeParse(post);
	if (!parseResult.success) {
		return null;
	}

	return <RenderPost post={parseResult.data} />;
};
