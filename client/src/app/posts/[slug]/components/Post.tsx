import { PostDocument } from '@/schemas/cms/PostDocument';
import { PostBody } from './PostBody';
import { PostTitle } from './PostTitle';
import { SerializedLexicalEditorData } from '@/schemas/lexical/SerializedLexicalEditorData';
import { PostAuthor, PostAuthorProps } from './PostAuthor';

const DEFAULT_TITLE = 'No title';
const DEFAULT_BODY: SerializedLexicalEditorData = {
	root: {
		children: [{ type: 'text', version: 1, text: 'No body' }],
		direction: null,
		format: '',
		indent: 0,
		type: 'root',
		version: 1,
	},
};

export type PostProps = {
	post: Pick<PostDocument, 'title' | 'body'> & {
		author: PostAuthorProps['author'];
	};
};

export const Post = ({ post }: PostProps) => {
	return (
		<div>
			<PostTitle title={post.title ?? DEFAULT_TITLE} />
			<PostAuthor author={post.author} />
			<PostBody body={post.body ?? DEFAULT_BODY} />
		</div>
	);
};
