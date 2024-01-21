'use client';

import { cva, cx } from 'class-variance-authority';
import { FC, useEffect, useState } from 'react';
import { Cross1Icon } from '@radix-ui/react-icons';
import { createSubscriber } from '@/actions/createSubscriber';
import { SubmitButton } from '../ui/SubmitButton';
import { useFormState } from 'react-dom';
import { z } from 'zod';
import dayjs from 'dayjs';
import * as Toast from '../radix/ToastPrimitive';

type Props = {};

const FOOTER_HIDDEN_AT_LOCAL_STORAGE_KEY = 'footerHiddenAt';

const FooterHiddenAtSchema = z.string().datetime().nullable();

const style = cva(['border-t', 'flex', 'justify-between', 'py-6', 'px-6'], {
	variants: {
		hidden: {
			true: ['hidden'],
		},
	},
});

// TODO: Store email in localStorage and check if already subscribed
export const Footer: FC<Props> = ({}) => {
	const [state, formAction] = useFormState(createSubscriber, null);
	const [footerHidden, setFooterHidden] = useState(true);

	useEffect(() => {
		const localStorageValue = FooterHiddenAtSchema.parse(
			localStorage.getItem(FOOTER_HIDDEN_AT_LOCAL_STORAGE_KEY)
		);
		if (!localStorageValue) {
			setFooterHidden(false);
		}

		const footerHiddenAt = dayjs(localStorageValue);
		const oneMonthAgo = dayjs().subtract(1, 'minute');

		setFooterHidden(footerHiddenAt.isAfter(oneMonthAgo));
	}, []);

	const hideFooter = () => {
		setFooterHidden(true);
		const now = new Date().toISOString();
		localStorage.setItem(FOOTER_HIDDEN_AT_LOCAL_STORAGE_KEY, now);
	};

	return (
		<div className={style({ hidden: footerHidden })}>
			<div className={cx(['flex', 'space-x-4', 'items-center'])}>
				<p className={cx(['font-bold'])}>
					Want to get an email whenever I post something new?
				</p>

				<form className={cx(['flex', 'space-x-4'])} action={formAction}>
					<input
						name="email"
						type="email"
						className={cx([
							'border',
							'rounded-md',
							'p-2',
							'min-w-64',
							'bg-slate-50',
						])}
						placeholder="Enter your email"
						required
					/>

					<SubmitButton
						className={cx([
							'bg-blue-500',
							'hover:bg-blue-400',
							'py-2',
							'px-3',
							'rounded-lg',
							'text-white',
							'text-md',
							'w-fit',
						])}
					>
						Subscribe
					</SubmitButton>
				</form>
			</div>

			<button onClick={hideFooter}>
				<Cross1Icon className={cx(['h-5', 'w-5'])} />
			</button>
		</div>
	);
};
