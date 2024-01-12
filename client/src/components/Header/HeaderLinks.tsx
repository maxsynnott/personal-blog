'use client';

import { FC, useEffect, useState } from 'react';
import { cva, cx } from 'class-variance-authority';
import { usePathname } from 'next/navigation';
import { HeaderLinkDef } from './types';
import { HEADER_LINK_IS_ACTIVE_FUNCTIONS } from './constants';
import Link from 'next/link';

type Props = {
	links: HeaderLinkDef[];
};

export const HeaderLinks: FC<Props> = ({ links }) => {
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
		<ul className={cx(['hidden', 'md:flex', 'space-x-6'])}>
			{links.map(({ text, href }) => {
				const isActive = activeHref === href;

				const style = cva(
					['text-sm', 'transition-colors', 'font-medium'],
					{
						variants: {
							state: {
								active: ['text-primary'],
								inactive: [
									'hover:text-primary',
									'text-primary-light',
								],
							},
						},
					}
				);

				return (
					<li key={href}>
						<Link
							className={style({
								state: isActive ? 'active' : 'inactive',
							})}
							href={href}
						>
							{text}
						</Link>
					</li>
				);
			})}
		</ul>
	);
};
