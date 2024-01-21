import { cx } from 'class-variance-authority';
import { HeaderLogo } from './HeaderLogo';
import { HeaderLinks } from './HeaderLinks';
import { HEADER_LINKS } from './constants';
import { HeaderMobileMenuButton } from './HeaderMobileMenuButton';
import { MobileMenu } from './MobileMenu';
import { HeaderContextProvider } from './HeaderContextProvider';
import { Box, Flex } from '@radix-ui/themes';
import { ThemeButton } from './ThemeButton';

export const Header = () => {
	return (
		<HeaderContextProvider>
			<Box
				asChild
				className={cx(['bg-gray-1', 'border-b', 'border-gray-6'])}
				position="sticky"
				top="0"
			>
				<nav>
					<Flex align="center" justify="between" p="4">
						<Flex align="center" gap="8">
							<HeaderLogo />

							<HeaderLinks links={HEADER_LINKS} />
						</Flex>

						<Flex align="center" gap="6">
							<ThemeButton />
							<HeaderMobileMenuButton />
						</Flex>
					</Flex>

					<MobileMenu links={HEADER_LINKS} />
				</nav>
			</Box>
		</HeaderContextProvider>
	);
};
