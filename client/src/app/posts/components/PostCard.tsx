import { AuthorAvatar } from '@/components/AuthorAvatar';
import { FormatDate } from '@/components/FormatDate';
import { DateFormat } from '@/enums';
import { PostDocument } from '@/schemas/cms/PostDocument';
import { cx } from 'class-variance-authority';
import NextLink from 'next/link';
import NextImage from 'next/image';
import { FC } from 'react';
import { Card, Box, Inset, Text, Heading, Flex } from '@radix-ui/themes';

type Props = {
	post: Pick<
		PostDocument,
		'createdAt' | 'slug' | 'title' | 'author' | 'description'
	>;
};

export const PostCard: FC<Props> = ({ post }) => {
	if (typeof post.author === 'number') {
		throw new Error('Post author is a number');
	}

	return (
		<Card size="1" variant="ghost" className={cx(['bg-gray-3'])}>
			<Flex direction="column" height="100%" gap="4">
				<Box asChild grow="1">
					<NextLink
						href={`/posts/${post.slug}`}
						className={cx(['hover:text-gray-11'])}
					>
						<Inset side="top" pb="current">
							<Box
								className={cx([
									'h-48',
									'w-full',
									'overflow-hidden',
								])}
								position={'relative'}
							>
								<NextImage
									src="https://miro.medium.com/v2/resize:fit:1400/0*HTIjmy_g7zt6I3bD"
									alt="Put a real alt here"
									fill
									objectFit="cover"
								/>
							</Box>
						</Inset>

						<Text as="p" size="1" weight="light">
							<FormatDate
								dateString={post.createdAt}
								dateFormat={DateFormat.SHORT}
							/>
						</Text>

						<Heading as="h3" size="5" weight="medium">
							{post.title}
						</Heading>

						<Text
							as="p"
							size="2"
							className={cx(['line-clamp-5', 'text-gray-12'])}
							weight="light"
						>
							{post.description}
						</Text>
					</NextLink>
				</Box>

				<Flex asChild align="center" gap="4">
					{/* TODO: Replace with author page link */}
					<NextLink href="#" className={cx(['hover:text-gray-11'])}>
						<AuthorAvatar author={post.author} radius="full" />

						<Box>
							<Text as="p" size="2" weight="medium">
								{post.author.displayName}
							</Text>
							<Text as="p" size="2" weight="light">
								Author
							</Text>
						</Box>
					</NextLink>
				</Flex>
			</Flex>
		</Card>
	);
};
