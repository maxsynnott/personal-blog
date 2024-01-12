import {
	HeaderLinkDef,
	HeaderLinkIsActiveFunction,
	HeaderLinkIsActiveFunctionKey,
} from './types';

export const HEADER_LINK_IS_ACTIVE_FUNCTIONS: Record<
	HeaderLinkIsActiveFunctionKey,
	HeaderLinkIsActiveFunction
> = {
	equals: (pathname, href) => pathname === href,
	startsWith: (pathname, href) => pathname.startsWith(href),
};

export const HEADER_LINKS: HeaderLinkDef[] = [
	{
		text: 'Home',
		href: '/',
		isActiveFunctionKey: 'equals',
	},
	{
		text: 'Blog',
		href: '/posts',
		isActiveFunctionKey: 'startsWith',
	},
];
