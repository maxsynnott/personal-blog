'use client';

import { FC, useEffect, useState } from 'react';
import { HeaderLinkDef } from './types';
import { cva, cx } from 'class-variance-authority';
import { usePathname } from 'next/navigation';
import { HEADER_LINK_IS_ACTIVE_FUNCTIONS } from './constants';
import Link from 'next/link';

type Props = {
	links: HeaderLinkDef[];
	closeMobileMenu: () => void;
};

export const MobileMenu: FC<Props> = ({ links, closeMobileMenu }) => {
	const pathname = usePathname();
	const [activeHref, setActiveHref] = useState<string | null>(null);

	useEffect(() => {
		for (const link of links) {
			const isActiveFunction =
				HEADER_LINK_IS_ACTIVE_FUNCTIONS[link.isActiveFunctionKey];
			const isActive = isActiveFunction(pathname, link.href);
			if (isActive) {
				setActiveHref(link.href);
				break;
			}
		}
	}, [links, pathname, setActiveHref]);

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
