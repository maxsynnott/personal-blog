import { FC } from 'react';
import * as AvatarPrimitive from '@/components/radix/AvatarPrimitive';
import { UserDocument } from '@/schemas/cms/UserDocument';
import { MediaDocument } from '@/schemas/cms/MediaDocument';
import { getPublicEnvVar } from '@/utilities/getPublicEnvVar';
import { cva, cx } from 'class-variance-authority';

type Props = {
	author: Pick<UserDocument, 'displayName'> & {
		avatar?: Pick<MediaDocument, 'url'> | number;
	};
	size?: 'sm' | 'md' | 'lg';
};

const rootStyles = cva(
	[
		'inline-flex',
		'justify-center',
		'items-center',
		'rounded-full',
		'bg-gradient-to-tr',
		'from-slate-200',
		'to-slate-50',
		'overflow-hidden',
		'font-medium',
		'tracking-wider',
	],
	{
		variants: {
			size: {
				sm: ['w-12', 'h-12', 'text-md'],
				md: ['w-16', 'h-16', 'text-xl'],
				lg: ['w-24', 'h-24', 'text-4xl'],
			},
		},
	}
);

export const AuthorAvatar: FC<Props> = ({ author, size = 'md' }) => {
	if (typeof author.avatar === 'number') {
		throw new Error('Post author avatar is a number');
	}

	const avatarUrl = author.avatar?.url
		? getPublicEnvVar('NEXT_PUBLIC_CMS_BASE_URL') + author.avatar.url
		: null;

	const initials = author.displayName
		.split(' ')
		.reduce((initials, word) => `${initials}${word[0]}`, '');

	return (
		<AvatarPrimitive.Root className={rootStyles({ size })}>
			{avatarUrl && (
				<AvatarPrimitive.Image
					src={avatarUrl}
					alt={author.displayName}
				/>
			)}

			<AvatarPrimitive.Fallback delayMs={avatarUrl ? 1000 : 0}>
				{initials}
			</AvatarPrimitive.Fallback>
		</AvatarPrimitive.Root>
	);
};
