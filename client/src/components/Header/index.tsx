'use client';

import { cx } from 'class-variance-authority';
import { useState } from 'react';
import { HeaderLogo } from './HeaderLogo';
import { HeaderLinks } from './HeaderLinks';
import { HEADER_LINKS } from './constants';
import { HeaderMobileMenuButton } from './HeaderMobileMenuButton';
import { MobileMenu } from './MobileMenu';

export const Header = () => {
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

	const toggleMobileMenu = () => {
		setIsMobileMenuOpen(!isMobileMenuOpen);
	};

	const closeMobileMenu = () => {
		setIsMobileMenuOpen(false);
	};

	return (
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

				<HeaderMobileMenuButton toggleMobileMenu={toggleMobileMenu} />
			</div>

			{isMobileMenuOpen && (
				<MobileMenu
					links={HEADER_LINKS}
					closeMobileMenu={closeMobileMenu}
				/>
			)}
		</nav>
	);
};
