'use client';

import Link from 'next/link';
import { cva, cx } from 'class-variance-authority';
import { usePathname } from 'next/navigation';
import { Input } from '../ui/Input';
import { useState } from 'react';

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
		text: 'Blog',
		href: '/posts',
		highlight: (pathname, href) => pathname.startsWith(href),
	},
];

export const Header = () => {
	const pathname = usePathname();
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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
					<Link href="/" className={cx(['text-xl', 'font-semibold'])}>
						Max Synnott
					</Link>

					<ul className={cx(['hidden', 'md:flex', 'space-x-6'])}>
						{linkDefs.map(({ text, href, highlight }) => {
							const isActive = highlight
								? highlight(pathname, href)
								: pathname === href;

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
											state: isActive
												? 'active'
												: 'inactive',
										})}
										href={href}
									>
										{text}
									</Link>
								</li>
							);
						})}
					</ul>
				</div>

				<button
					type="button"
					className={cx([
						'md:hidden',
						'inline-flex',
						'items-center',
						'justify-center',
						'p-2',
						'w-10',
						'h-10',
						'text-sm',
						'text-primary',
						'rounded-lg',
						'hover:bg-gray-100',
						'focus:outline-none',
						'focus:ring-2',
						'focus:ring-gray-200',
					])}
					onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
				>
					{/* Hamburger menu svg */}
					<svg
						className={cx(['w-5', 'h-5'])}
						aria-hidden="true"
						xmlns="http://www.w3.org/2000/svg"
						fill="none"
						viewBox="0 0 17 14"
					>
						<path
							stroke="currentColor"
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth="2"
							d="M1 1h15M1 7h15M1 13h15"
						/>
					</svg>
				</button>

				<Input
					className={cx(['hidden', 'md:block'])}
					type="search"
					placeholder="Search..."
				/>
			</div>

			{isMobileMenuOpen && (
				<div
					className={cx([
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
					<Input
						className={cx(['block', 'md:hidden', 'mb-2'])}
						type="search"
						placeholder="Search..."
					/>

					{linkDefs.map(({ href, text, highlight }) => {
						const isActive = highlight
							? highlight(pathname, href)
							: pathname === href;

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
								href={href}
								className={style({
									state: isActive ? 'active' : 'inactive',
								})}
								onClick={() => setIsMobileMenuOpen(false)}
							>
								{text}
							</Link>
						);
					})}
				</div>
			)}
		</nav>
	);
};
