'use client';

import { FC } from 'react';
import { Input } from '../ui/input';

type Props = {};

export const HeaderSearch: FC<Props> = () => {
	return (
		<search>
			<Input type="search" placeholder="Search..." />
		</search>
	);
};
