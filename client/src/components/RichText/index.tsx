import { SerializedLexicalEditorData } from '@/schemas/lexical/SerializedLexicalEditorData';
// TODO: Replace with official package once published
import {
	PayloadLexicalReactRenderer,
	PayloadLexicalReactRendererContent,
} from '@atelier-disko/payload-lexical-react-renderer';

type Props = {
	lexicalEditorData: SerializedLexicalEditorData;
	HtmlElementTagName?: keyof HTMLElementTagNameMap;
	className?: string;
};

export const RichText = ({
	lexicalEditorData,
	HtmlElementTagName = 'div',
	className,
}: Props) => {
	return (
		<HtmlElementTagName className={className}>
			<PayloadLexicalReactRenderer
				content={
					lexicalEditorData as PayloadLexicalReactRendererContent
				}
			/>
		</HtmlElementTagName>
	);
};
