'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FC } from 'react';
import { styles } from './styles';

type LinkDef = {
	text: string;
	href: string;
	highlight?: (pathname: string, href: string) => boolean;
};

const linkDefs: LinkDef[] = [
	{
		text: 'Home',
		href: '/',
	},
	{
		text: 'Posts',
		href: '/posts',
		highlight: (pathname, href) => pathname.startsWith(href),
	},
];

type Props = {};

export const HeaderLinks: FC<Props> = () => {
	const pathname = usePathname();

	return (
		<nav className="flex items-center space-x-4 lg:space-x-6">
			{linkDefs.map(({ text, href, highlight }) => {
				const isActive = highlight
					? highlight(pathname, href)
					: pathname === href;

				return (
					<Link
						className={styles.link({
							state: isActive ? 'active' : 'inactive',
						})}
						key={href}
						href={href}
					>
						{text}
					</Link>
				);
			})}
		</nav>
	);
};
