import { RenderLexicalContent } from '@/components/RenderLexicalContent';
import { SerializedLexicalEditorData } from '@/schemas/lexical/SerializedLexicalEditorData';
import { cx } from 'class-variance-authority';

type Props = {
	body: SerializedLexicalEditorData;
};

export const PostBody = ({ body }: Props) => {
	return (
		<div className={cx(['container', 'lg:px-64', 'md:px-16', 'px-4'])}>
			<RenderLexicalContent
				lexicalEditorData={body}
				HtmlElementTagName="article"
			/>
		</div>
	);
};
