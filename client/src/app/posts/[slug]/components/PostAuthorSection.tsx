import { cx } from 'class-variance-authority';
import { FC } from 'react';
import { PostAuthorAvatar } from './PostAuthorAvatar';
import { PostDocument } from '@/schemas/cms/PostDocument';
import { Tooltip } from '@/components/ui/Tooltip';
import { formatDate, DateFormat } from '@/utilities/formatDate';

type Props = {
	post: Pick<PostDocument, 'author' | 'updatedAt' | 'createdAt'>;
};

export const PostAuthorSection: FC<Props> = ({ post }) => {
	if (typeof post.author === 'number') {
		throw new Error('Post author is a number');
	}

	const postHasBeenUpdated = post.updatedAt !== post.createdAt;

	const tooltipContent = postHasBeenUpdated ? (
		<div className={cx(['flex', 'space-x-3'])}>
			<p className={cx(['font-medium'])}>
				Last updated at:
				<br />
				Created at:
			</p>
			<p>
				{formatDate(post.updatedAt, DateFormat.LONG_WITH_TIME)}
				<br />
				{formatDate(post.createdAt, DateFormat.LONG_WITH_TIME)}
			</p>
		</div>
	) : (
		<p>{formatDate(post.createdAt, DateFormat.LONG_WITH_TIME)}</p>
	);

	return (
		<div className={cx(['flex', 'items-center', 'space-x-4'])}>
			<PostAuthorAvatar author={post.author} />

			<div>
				<p className={cx(['font-semibold'])}>
					{post.author.displayName}
				</p>

				<p className={cx(['text-sm', 'text-primary-light'])}>Author</p>

				<Tooltip
					contentProps={{ side: 'right' }}
					content={tooltipContent}
					mobileSupport={true}
				>
					<p className={cx(['text-sm', 'text-primary-light'])}>
						{formatDate(post.updatedAt)}
						{postHasBeenUpdated && '*'}
					</p>
				</Tooltip>
			</div>
		</div>
	);
};
