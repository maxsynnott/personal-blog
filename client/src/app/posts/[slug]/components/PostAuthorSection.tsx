import { cx } from 'class-variance-authority';
import { FC } from 'react';
import { PostAuthorAvatar } from './PostAuthorAvatar';
import { PostDocument } from '@/schemas/cms/PostDocument';
import { formatDate } from '@/utilities/formatDate';

type Props = {
	post: Pick<PostDocument, 'author' | 'createdAt'>;
};

export const PostAuthorSection: FC<Props> = ({ post }) => {
	if (typeof post.author === 'number') {
		throw new Error('Post author is a number');
	}

	return (
		<div className={cx(['flex', 'items-center', 'space-x-4'])}>
			<PostAuthorAvatar author={post.author} />

			<div className={cx(['flex-1'])}>
				<p className={cx(['font-semibold'])}>
					{post.author.displayName}
				</p>

				<p className={cx(['text-sm', 'text-primary-light'])}>Author</p>

				<p className={cx(['text-sm', 'text-primary-light'])}>
					{formatDate(post.createdAt)}
				</p>
			</div>
		</div>
	);
};
