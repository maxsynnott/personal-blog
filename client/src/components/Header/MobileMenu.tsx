'use client';

import { FC, useCallback } from 'react';
import { HeaderLinkDef } from './types';
import { cva, cx } from 'class-variance-authority';
import Link from 'next/link';
import { useHeaderContext } from './HeaderContextProvider';

type Props = {
	links: HeaderLinkDef[];
};

export const MobileMenu: FC<Props> = ({ links }) => {
	const { mobileMenuIsOpen, setMobileMenuIsOpen, activeHref } =
		useHeaderContext();

	const closeMobileMenu = useCallback(() => {
		setMobileMenuIsOpen(false);
	}, [setMobileMenuIsOpen]);

	if (!mobileMenuIsOpen) return null;

	return (
		<div
			className={cx([
				'md:hidden',
				'absolute',
				'w-full',
				'flex',
				'flex-col',
				'bg-white',
				'p-4',
				'pt-0',
				'border-b',
			])}
		>
			{links.map(({ href, text }) => {
				const isActive = activeHref === href;

				const style = cva(['p-3', 'rounded'], {
					variants: {
						state: {
							active: ['bg-primary-light', 'text-white'],
							inactive: ['hover:bg-gray-100'],
						},
					},
				});

				return (
					<Link
						key={href}
						href={href}
						className={style({
							state: isActive ? 'active' : 'inactive',
						})}
						onClick={closeMobileMenu}
					>
						{text}
					</Link>
				);
			})}
		</div>
	);
};
