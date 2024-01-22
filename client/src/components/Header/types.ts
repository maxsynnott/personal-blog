import { IconProps } from '@radix-ui/react-icons/dist/types';
import { Route } from 'next';

export type HeaderLinkIsActiveFunctionKey = 'equals' | 'startsWith';

export type HeaderLinkIsActiveFunction = (
	pathname: string,
	href: string,
) => boolean;

export type HeaderLinkDef = {
	text: string;
	href: Route;
	isActiveFunctionKey: HeaderLinkIsActiveFunctionKey;
};

export type HeaderSocialLinkDef = {
	Icon: React.ForwardRefExoticComponent<
		IconProps & React.RefAttributes<SVGSVGElement>
	>;
	href: Route;
};
