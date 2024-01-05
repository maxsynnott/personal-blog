import { Config } from '@cms/src/payload-types';

type Collections = Config['collections'];
export type CollectionName = keyof Collections;
type CollectionAttributeNames<C extends CollectionName> = Extract<
	keyof Collections[C],
	string
>;

type WhereOperator =
	| 'equals'
	| 'not_equals'
	| 'greater_than'
	| 'greater_than_equal'
	| 'less_than'
	| 'less_than_equal'
	| 'like'
	| 'contains'
	| 'in'
	| 'not_in'
	| 'all'
	| 'exists'
	| 'near';

type BaseQueryParams = {
	depth?: number;
	locale?: string;
	'fallback-locale'?: string;
};

export type FindManyQueryParams<CollectionName extends keyof Collections> =
	BaseQueryParams & {
		sort?:
			| CollectionAttributeNames<CollectionName>
			| `-${CollectionAttributeNames<CollectionName>}`;
		where?: Partial<
			Record<
				CollectionAttributeNames<CollectionName>,
				Partial<Record<WhereOperator, string>>
			>
		>;
		limit?: string;
		page?: string;
	};

export type DefaultComponentProps = { className?: string | string[] };
