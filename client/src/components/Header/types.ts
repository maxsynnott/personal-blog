import { IconProps } from '@radix-ui/react-icons/dist/types';

export type HeaderLinkIsActiveFunctionKey = 'equals' | 'startsWith';

export type HeaderLinkIsActiveFunction = (
	pathname: string,
	href: string
) => boolean;

export type HeaderLinkDef = {
	text: string;
	href: string;
	isActiveFunctionKey: HeaderLinkIsActiveFunctionKey;
};

export type HeaderSocialLinkDef = {
	Icon: React.ForwardRefExoticComponent<
		IconProps & React.RefAttributes<SVGSVGElement>
	>;
	href: string;
};
