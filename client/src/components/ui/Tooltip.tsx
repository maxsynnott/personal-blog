'use client';

import {
	FC,
	PropsWithChildren,
	ReactNode,
	RefAttributes,
	useState,
} from 'react';
import * as TooltipPrimitive from '../radix/TooltipPrimitive';
import { cx } from 'class-variance-authority';

type Props = {
	content: ReactNode;
	contentProps?: TooltipPrimitive.TooltipContentProps &
		RefAttributes<HTMLDivElement>;
	mobileSupport?: boolean;
};

export const Tooltip: FC<PropsWithChildren<Props>> = ({
	content,
	children,
	contentProps,
	mobileSupport,
}) => {
	const [open, setOpen] = useState(false);

	const mobileTriggerProps: TooltipPrimitive.TooltipTriggerProps = {
		onClick: () => setOpen((prevOpen) => !prevOpen),
		onFocus: () => setTimeout(() => setOpen(true), 0), // timeout needed to run this after onOpenChange to prevent bug on mobile
		onBlur: () => setOpen(false),
	};

	return (
		<TooltipPrimitive.Root
			delayDuration={0}
			open={open}
			onOpenChange={setOpen}
		>
			<TooltipPrimitive.Trigger
				asChild
				{...(mobileSupport ? mobileTriggerProps : {})}
			>
				{children}
			</TooltipPrimitive.Trigger>
			<TooltipPrimitive.Content
				className={cx([
					'bg-white',
					'shadow-md',
					'p-2',
					'rounded-md',
					'border',
					'text-xs',
				])}
				side="top"
				align="center"
				{...contentProps}
			>
				{content}
				<TooltipPrimitive.Arrow width={11} height={5} />
			</TooltipPrimitive.Content>
		</TooltipPrimitive.Root>
	);
};
