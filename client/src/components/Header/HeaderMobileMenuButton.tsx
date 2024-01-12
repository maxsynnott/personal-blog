'use client';

import { cx } from 'class-variance-authority';
import { FC } from 'react';
import { useHeaderContext } from './HeaderContextProvider';

type Props = {};

export const HeaderMobileMenuButton: FC<Props> = () => {
	const { toggleMobileMenuIsOpen } = useHeaderContext();

	return (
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
			onClick={toggleMobileMenuIsOpen}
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
	);
};
