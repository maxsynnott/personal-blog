import { ComponentProps, FC } from 'react';
import * as AvatarPrimitive from '@/components/radix/AvatarPrimitive';
import { UserDocument } from '@/schemas/cms/UserDocument';
import { MediaDocument } from '@/schemas/cms/MediaDocument';
import { getPublicEnvVar } from '@/utilities/getPublicEnvVar';
import { Avatar } from '@radix-ui/themes';

type Props = {
	author: Pick<UserDocument, 'displayName'> & {
		avatar?: Pick<MediaDocument, 'url'> | number;
	};
} & Omit<ComponentProps<typeof Avatar>, 'src' | 'fallback'>;

export const AuthorAvatar: FC<Props> = ({ author, ...avatarProps }) => {
	if (typeof author.avatar === 'number') {
		throw new Error('Post author avatar is a number');
	}

	const avatarUrl = author.avatar?.url
		? getPublicEnvVar('NEXT_PUBLIC_CMS_BASE_URL') + author.avatar.url
		: undefined;

	const initials = author.displayName
		.split(' ')
		.reduce((initials, word) => `${initials}${word[0]}`, '');

	return <Avatar src={avatarUrl} fallback={initials} {...avatarProps} />;
};
