import { RichText } from '@/components/RichText';
import { SerializedLexicalEditorData } from '@/schemas/lexical/SerializedLexicalEditorData';

type Props = {
	body: SerializedLexicalEditorData;
};

export const PostBody = ({ body }: Props) => {
	return (
		<RichText
			lexicalEditorData={body}
			className="post-body-container lg:px-64 md:px-16 px-4"
			HtmlElementTagName="article"
		/>
	);
};
