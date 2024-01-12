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
