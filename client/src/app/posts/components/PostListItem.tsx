import { PostDocument } from '@/schemas/cms/PostDocument';
import { FC } from 'react';

type Props = {
	post: PostDocument;
};

export const PostListItem: FC<Props> = ({ post }) => {
	return (
		<li>
			<a href={`/posts/${post.slug}`}>{post.title ?? post.slug}</a>
		</li>
	);
};
