'use client';

import {
	ButtonHTMLAttributes,
	DetailedHTMLProps,
	FC,
	PropsWithChildren,
} from 'react';
import { useFormStatus } from 'react-dom';

type Props = Omit<
	DetailedHTMLProps<
		ButtonHTMLAttributes<HTMLButtonElement>,
		HTMLButtonElement
	>,
	'disabled' | 'aria-disabled' | 'children' | 'type'
>;

export const SubmitButton: FC<PropsWithChildren<Props>> = ({
	children,
	...props
}) => {
	const { pending } = useFormStatus();

	return (
		<button
			type="submit"
			disabled={pending}
			aria-disabled={pending}
			{...props}
		>
			{children}
		</button>
	);
};
