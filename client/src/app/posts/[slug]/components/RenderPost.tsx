import { RenderLexicalContent } from '@/components/RenderLexicalContent';
import { cx } from 'class-variance-authority';
import { FC } from 'react';
import { PostAuthorSection } from './PostAuthorSection';
import { PostTitle } from './PostTitle';
import { PostDocument } from '@/schemas/cms/PostDocument';
import * as Separator from '@/components/radix/SeparatorPrimitive';
import { FormatDate } from '@/components/FormatDate';

type Props = {
	post: Omit<PostDocument, 'id'>;
};

export const RenderPost: FC<Props> = ({ post }) => {
	const postHasBeenUpdated = post.updatedAt !== post.createdAt;

	return (
		<div
			className={cx([
				'container',
				'mx-auto',
				'lg:px-64',
				'md:px-16',
				'px-4',
				'flex',
				'flex-col',
				'space-y-6',
				'pt-12',
			])}
		>
			{postHasBeenUpdated && (
				<p className={cx(['text-xs', 'text-primary-light'])}>
					This post was last updated on{' '}
					<FormatDate
						dateString={post.updatedAt}
						dateFormat="MMMM D, YYYY [at] h:mm A"
					/>
				</p>
			)}

			<PostAuthorSection post={post} />

			<Separator.Root
				className={cx(['h-px', 'w-full', 'bg-slate-200'])}
			/>

			<PostTitle title={post.title ?? 'Untitled'} />

			{post.body ? (
				<RenderLexicalContent
					HtmlElementTagName="article"
					lexicalEditorData={post.body}
					className={cx(['post-body'])}
				/>
			) : (
				<p>No body</p>
			)}
		</div>
	);
};
