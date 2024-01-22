import { cx } from 'class-variance-authority';
import { HeaderLogo } from './HeaderLogo';
import { HeaderLinks } from './HeaderLinks';
import { HEADER_LINKS } from './constants';
import { HeaderMobileMenuButton } from './HeaderMobileMenuButton';
import { MobileMenu } from './MobileMenu';
import { HeaderContextProvider } from './HeaderContextProvider';
import { Box, Flex, Separator } from '@radix-ui/themes';
import { ThemeButton } from './ThemeButton';

export const Header = () => {
	return (
		<HeaderContextProvider>
			<Box
				asChild
				className={cx([
					'bg-gray-2',
					'border-b',
					'border-gray-5',
					'z-50',
				])}
				position="sticky"
				top="0"
			>
				<nav>
					<Flex align="center" justify="between" p="4">
						<HeaderLogo />

						<Flex align="center" gap="4">
							<Flex
								display={{ initial: 'none', md: 'flex' }}
								align="center"
								gap="4"
							>
								<HeaderLinks links={HEADER_LINKS} />
								<Separator orientation="vertical" />
							</Flex>

							<Flex align="center" gap="6">
								<ThemeButton />
								<HeaderMobileMenuButton />
							</Flex>
						</Flex>
					</Flex>

					<MobileMenu links={HEADER_LINKS} />
				</nav>
			</Box>
		</HeaderContextProvider>
	);
};
