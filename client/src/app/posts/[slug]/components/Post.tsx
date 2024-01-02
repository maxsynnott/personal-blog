import { PostDocument } from '@/schemas/cms/PostDocument';
import { PostBody } from './PostBody';
import { PostHeader } from './PostHeader';
import { SerializedLexicalEditorData } from '@/schemas/lexical/SerializedLexicalEditorData';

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

type Props = {
	post: PostDocument;
};

export const Post = ({ post }: Props) => {
	return (
		<div>
			<PostHeader title={post.title ?? DEFAULT_TITLE} />
			<PostBody body={post.body ?? DEFAULT_BODY} />
		</div>
	);
};
