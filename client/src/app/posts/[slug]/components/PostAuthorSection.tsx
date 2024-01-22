import { cx } from 'class-variance-authority';
import { FC } from 'react';
import { PostDocument } from '@/schemas/cms/PostDocument';
import { AuthorAvatar } from '@/components/AuthorAvatar';
import { FormatDate } from '@/components/FormatDate';
import { Flex, Box, Text } from '@radix-ui/themes';

type Props = {
	post: Pick<PostDocument, 'author' | 'createdAt'>;
};

export const PostAuthorSection: FC<Props> = ({ post }) => {
	if (typeof post.author === 'number') {
		throw new Error('Post author is a number');
	}

	return (
		<Flex align="center" gap="2">
			<AuthorAvatar author={post.author} size="5" radius="full" />

			<Box>
				<Text as="p" weight="bold" size="3">
					{post.author.displayName}
				</Text>

				<Text
					as="p"
					size="2"
					weight="light"
					className={cx(['text-sm', 'text-primary-light'])}
				>
					Author
					<br />
					<FormatDate dateString={post.createdAt} />
				</Text>
			</Box>
		</Flex>
	);
};
