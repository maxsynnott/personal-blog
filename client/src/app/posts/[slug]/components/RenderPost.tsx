import { RenderLexicalContent } from '@/components/RenderLexicalContent';
import { cx } from 'class-variance-authority';
import { FC } from 'react';
import { PostAuthorSection } from './PostAuthorSection';
import { PostDocument } from '@/schemas/cms/PostDocument';
import { FormatDate } from '@/components/FormatDate';
import { Flex, Text, Heading, Separator, Box } from '@radix-ui/themes';
import { SubscribeSection } from './SubscribeSection';

type Props = {
	post: Omit<PostDocument, 'id'>;
};

export const RenderPost: FC<Props> = ({ post }) => {
	const postHasBeenUpdated = post.updatedAt !== post.createdAt;

	return (
		<Flex
			py="9"
			direction="column"
			mx="auto"
			px="4"
			className={cx(['max-w-3xl'])}
			gap="5"
		>
			{postHasBeenUpdated && (
				<Text as="p" size="1" weight="light">
					This post was last updated on{' '}
					<FormatDate
						dateString={post.updatedAt}
						dateFormat="MMMM D, YYYY [at] h:mm A"
					/>
				</Text>
			)}

			<PostAuthorSection post={post} />

			<Separator asChild>
				<Box className={cx(['w-full'])} />
			</Separator>

			<Heading as="h1" size="8">
				{post.title}
			</Heading>

			{post.body ? (
				<RenderLexicalContent
					HtmlElementTagName="article"
					lexicalEditorData={post.body}
					className={cx(['post-body'])}
				/>
			) : (
				<p>No body</p>
			)}

			<Separator asChild>
				<Box className={cx(['w-full'])} />
			</Separator>

			<SubscribeSection />
		</Flex>
	);
};
