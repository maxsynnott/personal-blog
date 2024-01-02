'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

type LinkDef = {
	text: string;
	href: string;
	highlight?: (pathname: string, href: string) => boolean;
};

const links: LinkDef[] = [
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

export const Header = () => {
	const pathname = usePathname();

	return (
		<header className="flex justify-evenly py-2 border-b">
			{links.map(({ text, href, highlight }) => {
				const isActive = highlight
					? highlight(pathname, href)
					: pathname === href;

				const textColorClass = isActive
					? 'text-blue-500'
					: 'text-black';

				return (
					<Link
						key={href}
						href={href}
						className={[textColorClass].join(' ')}
					>
						{text}
					</Link>
				);
			})}
		</header>
	);
};
