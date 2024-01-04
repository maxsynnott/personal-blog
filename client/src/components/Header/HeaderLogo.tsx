import Link from 'next/link';
import { FC } from 'react';

type Props = {};

export const HeaderLogo: FC<Props> = () => {
	return (
		<Link href="/" className="text-xl font-semibold">
			Max Synnott
		</Link>
	);
};
