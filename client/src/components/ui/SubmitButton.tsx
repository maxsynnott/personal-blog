'use client';

import { Button } from '@radix-ui/themes';
import { ComponentProps, FC } from 'react';
import { useFormStatus } from 'react-dom';

type Props = Omit<
	ComponentProps<typeof Button>,
	'disabled' | 'aria-disabled' | 'type'
>;

export const SubmitButton: FC<Props> = ({ children, ...props }) => {
	const { pending } = useFormStatus();

	return (
		<Button
			type="submit"
			disabled={pending}
			aria-disabled={pending}
			{...props}
		>
			{children}
		</Button>
	);
};
