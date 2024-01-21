import NextLink from 'next/link';
import { FC } from 'react';
import { Link } from '@radix-ui/themes';

export const HeaderLogo: FC = () => {
	return (
		<Link asChild size="4">
			<NextLink href="/">Max Synnott</NextLink>
		</Link>
	);
};
