import { AuthorDocument } from '@/schemas/cms/AuthorDocument';

export type PostAuthorProps = {
	author: Pick<AuthorDocument, 'displayName'>;
};

export const PostAuthor = ({ author }: PostAuthorProps) => {
	return (
		<div className="py-2 border-y-2">
			<p className="text-center">Written by: {author.displayName}</p>
		</div>
	);
};
