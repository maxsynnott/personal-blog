import { cx } from 'class-variance-authority';
import Link from 'next/link';
import { FC } from 'react';

export const HeaderLogo: FC = () => {
	return (
		<Link href="/" className={cx(['text-xl', 'font-semibold'])}>
			Max Synnott
		</Link>
	);
};
