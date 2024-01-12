import { cx } from 'class-variance-authority';
import { HeaderLogo } from './HeaderLogo';
import { HeaderLinks } from './HeaderLinks';
import { HEADER_LINKS } from './constants';
import { HeaderMobileMenuButton } from './HeaderMobileMenuButton';
import { MobileMenu } from './MobileMenu';
import { HeaderContextProvider } from './HeaderContextProvider';

export const Header = () => {
	return (
		<HeaderContextProvider>
			<nav
				className={cx([
					'bg-white',
					'border-gray-200',
					'border-b',
					'sticky',
					'top-0',
				])}
			>
				<div
					className={cx([
						'flex',
						'flex-wrap',
						'items-center',
						'justify-between',
						'mx-auto',
						'p-4',
					])}
				>
					<div className={cx(['flex', 'items-center', 'space-x-8'])}>
						<HeaderLogo />

						<HeaderLinks links={HEADER_LINKS} />
					</div>

					<HeaderMobileMenuButton />
				</div>

				<MobileMenu links={HEADER_LINKS} />
			</nav>
		</HeaderContextProvider>
	);
};
