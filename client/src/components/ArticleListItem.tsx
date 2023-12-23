import { FC } from 'react';
import { ArticleResponse } from '../clients/cms/schemas/ArticleResponse';

type Props = {
	articleResponse: ArticleResponse;
};

export const ArticleListItem: FC<Props> = ({
	articleResponse: { attributes },
}) => {
	return (
		<li>
			<a href={`/articles/${attributes.slug}`}>
				{attributes.title ?? attributes.slug}
			</a>
		</li>
	);
};
