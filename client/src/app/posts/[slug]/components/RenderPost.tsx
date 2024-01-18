import { RenderLexicalContent } from '@/components/RenderLexicalContent';
import { cx } from 'class-variance-authority';
import { FC } from 'react';
import { PostAuthorSection } from './PostAuthorSection';
import { PostTitle } from './PostTitle';
import { PostDocument } from '@/schemas/cms/PostDocument';

type Props = {
	post: Omit<PostDocument, 'id'>;
};

export const RenderPost: FC<Props> = ({ post }) => {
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
			<PostAuthorSection post={post} />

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
