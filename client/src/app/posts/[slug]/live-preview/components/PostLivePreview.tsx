'use client';

import { PostDocument } from '@/schemas/cms/PostDocument';
import { useLivePreview } from '@payloadcms/live-preview-react';
import { Post, PostProps } from '../../components/Post';
import { getPublicEnvVar } from '@/utilities/getPublicEnvVar';
import { PostAuthorProps } from '../../components/PostAuthor';

type Props = {
	initialPostDocument?: Partial<PostDocument>;
};

export const PostLivePreview = ({ initialPostDocument = {} }: Props) => {
	const { data: post } = useLivePreview<Partial<PostDocument>>({
		initialData: initialPostDocument,
		serverURL: getPublicEnvVar('NEXT_PUBLIC_CMS_BASE_URL'),
	});

	let authorUser: PostAuthorProps['user'] = { displayName: 'No author' };
	if (post.author && typeof post.author !== 'number') {
		authorUser = post.author;
	}

	return (
		<Post
			post={{
				body: post.body ?? null,
				title: post.title ?? null,
				author: authorUser,
			}}
		/>
	);
};
