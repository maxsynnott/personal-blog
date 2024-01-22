import NextLink from 'next/link';
import { FC } from 'react';
import { Link } from '@radix-ui/themes';

export const HeaderLogo: FC = () => {
	return (
		<Link asChild size="5" color="gray" weight="bold">
			<NextLink href="/">Max Synnott</NextLink>
		</Link>
	);
};
