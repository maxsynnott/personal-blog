'use client';

import { FC } from 'react';
import { cva, cx } from 'class-variance-authority';
import { HeaderLinkDef } from './types';
import Link from 'next/link';
import { useHeaderContext } from './HeaderContextProvider';

type Props = {
	links: HeaderLinkDef[];
};

export const HeaderLinks: FC<Props> = ({ links }) => {
	const { activeHref } = useHeaderContext();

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
