import { cx } from 'class-variance-authority';
import Link from 'next/link';
import { FC } from 'react';
import { HeaderSocialLinkDef } from './types';

type Props = {
	socialLinks: HeaderSocialLinkDef[];
};

export const HeaderSocialLinks: FC<Props> = ({ socialLinks }) => {
	return (
		<ul className={cx(['flex', 'space-x-4'])}>
			{socialLinks.map(({ Icon, href }) => {
				return (
					<li key={href}>
						<Link href={href}>
							<Icon
								className={cx([
									'h-5',
									'w-5',
									'text-slate-600',
									'hover:text-slate-800',
								])}
							/>
						</Link>
					</li>
				);
			})}
		</ul>
	);
};
