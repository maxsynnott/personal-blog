import { cx } from 'class-variance-authority';
import { FC } from 'react';
import { PostDocument } from '@/schemas/cms/PostDocument';
import { AuthorAvatar } from '@/components/AuthorAvatar';
import { FormatDate } from '@/components/FormatDate';

type Props = {
	post: Pick<PostDocument, 'author' | 'createdAt'>;
};

export const PostAuthorSection: FC<Props> = ({ post }) => {
	if (typeof post.author === 'number') {
		throw new Error('Post author is a number');
	}

	return (
		<div className={cx(['flex', 'items-center', 'space-x-4'])}>
			<AuthorAvatar author={post.author} size="md" />

			<div>
				<p className={cx(['font-semibold'])}>
					{post.author.displayName}
				</p>
				<p className={cx(['text-sm', 'text-primary-light'])}>Author</p>
				<p className={cx(['text-sm', 'text-primary-light'])}>
					<FormatDate dateString={post.createdAt} />
				</p>
			</div>
		</div>
	);
};
