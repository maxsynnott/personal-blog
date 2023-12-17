'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

type LinkDef = {
	text: string;
	href: string;
};

const links: LinkDef[] = [
	{
		text: 'Home',
		href: '/',
	},
	{
		text: 'Articles',
		href: '/articles',
	},
];

export const Header = () => {
	const pathname = usePathname();

	return (
		<header className="flex justify-evenly py-2 border-b">
			{links.map(({ text, href }) => {
				const isActive = pathname === href;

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
