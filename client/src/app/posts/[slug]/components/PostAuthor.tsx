import { PostDocument } from '@/schemas/cms/PostDocument';
import { UserDocument } from '@/schemas/cms/UserDocument';

export type PostAuthorProps = {
	user: Pick<UserDocument, 'displayName'>;
};

export const PostAuthor = ({ user }: PostAuthorProps) => {
	return (
		<div className="py-2 border-y-2">
			<p className="text-center">Written by: {user.displayName}</p>
		</div>
	);
};
