import { cx } from 'class-variance-authority';
import NextLink from 'next/link';
import { Flex, Heading, Text, Button, Container } from '@radix-ui/themes';
import { ReaderIcon } from '@radix-ui/react-icons';

export default function Page() {
	return (
		<Flex height="100%" justify="center" align="center" px="4">
			<Flex direction="column" gap="6">
				<Flex direction="column" align="start">
					<Heading as="h2" size="4">
						Welcome to the personal website of
					</Heading>
					<Heading
						as="h1"
						size="9"
						className={cx([
							'text-transparent',
							'bg-gradient-to-r',
							'from-sky-10',
							'to-pink-9',
							'bg-clip-text',
						])}
					>
						MAX SYNNOTT
					</Heading>
				</Flex>

				<Text as="p" className={cx(['max-w-lg'])}>
					Here I{`'`}ll do some writing about stuff I find
					interesting. I might post some photography too idk.
					¯\_(ツ)_/¯
				</Text>

				<Flex direction="column" gap="2">
					<Text as="p">
						Maybe you{`'`}ll find something interesting too?
					</Text>

					<Button
						asChild
						variant="soft"
						size="3"
						className={cx(['w-fit'])}
						color="sky"
					>
						<NextLink href="/posts">
							<ReaderIcon />
							View Blog
						</NextLink>
					</Button>
				</Flex>
			</Flex>
		</Flex>
	);
}
