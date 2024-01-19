import { AuthorAvatar } from '@/components/AuthorAvatar';
import { FormatDate } from '@/components/FormatDate';
import { DateFormat } from '@/enums';
import { PostDocument } from '@/schemas/cms/PostDocument';
import { cx } from 'class-variance-authority';
import Link from 'next/link';
import { FC } from 'react';

type Props = {
	post: Pick<
		PostDocument,
		'createdAt' | 'slug' | 'title' | 'author' | 'description'
	>;
};

export const PostCard: FC<Props> = ({ post }) => {
	if (typeof post.author === 'number') {
		throw new Error('Post author is a number');
	}

	return (
		<div className={cx(['flex', 'flex-col', 'space-y-4'])}>
			<p className={cx('text-xs', 'text-primary-light', 'font-light')}>
				<FormatDate
					dateString={post.createdAt}
					dateFormat={DateFormat.SHORT}
				/>
			</p>

			<Link
				href={`/posts/${post.slug}`}
				className={cx([
					'hover:text-primary-light',
					'flex',
					'flex-col',
					'space-y-4',
					'flex-1',
				])}
			>
				<h3 className={cx(['font-medium', 'text-lg', 'line-clamp-2'])}>
					{post.title}
				</h3>

				<p
					className={cx([
						'text-sm',
						'text-primary-light',
						'font-light',
						'line-clamp-3',
					])}
				>
					{post.description}
				</p>
			</Link>

			<div className={cx(['flex', 'space-x-3', 'items-center'])}>
				<AuthorAvatar author={post.author} size="sm" />

				<div>
					<p className={cx(['font-semibold'])}>
						{post.author.displayName}
					</p>
					<p className={cx(['text-sm', 'text-primary-light'])}>
						Author
					</p>
				</div>
			</div>
		</div>
	);
};
