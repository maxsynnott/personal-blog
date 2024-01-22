import { cms } from '@/clients/cms';
import { cx } from 'class-variance-authority';
import { PostCard } from './components/PostCard';
import { Metadata } from 'next';
import { Flex, Heading, Text, Separator, Grid } from '@radix-ui/themes';

export const metadata: Metadata = {
	title: 'All Posts',
};

// TODO: Implement pagination logic
export default async function Page() {
	const { docs: posts } = await cms.posts.findMany();

	return (
		<Flex direction="column" p="6" pt="9" gap="9">
			<Flex direction="column">
				<Heading as="h1" size="8" weight="medium">
					From the blog
				</Heading>

				<Heading as="h2" size="4" weight="light">
					Maybe you'll find something interesting?
				</Heading>
			</Flex>

			<Separator className={cx(['w-full'])} />

			<Grid
				columns={{ initial: '1', sm: '2', md: '3', lg: '4' }}
				gapX="9"
				gapY="9"
			>
				{posts.map((post) => {
					return <PostCard key={post.id} post={post} />;
				})}
			</Grid>
		</Flex>
	);
}
