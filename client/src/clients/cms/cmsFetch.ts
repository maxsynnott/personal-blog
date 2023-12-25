import qs from 'qs';
import { ArticleListResponse } from './schemas/ArticleListResponse';

const CMS_BASE_URL =
	process.env.STRAPI_API_BASE_URL ?? 'http://localhost:1337/api';

const DEFAULT_HEADERS = {
	authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
};

type PathResponses = {
	'/articles': ArticleListResponse;
};

type PathType = keyof PathResponses;

type PathOptions<P extends PathType> = {
	path: P;
	queryParams: Record<any, any>;
};

export const cmsFetch = async <Path extends PathType>(
	path: Path | PathOptions<Path>,
	options: RequestInit = {}
) => {
	const headers = {
		...DEFAULT_HEADERS,
		...options.headers,
	};

	let endpoint = CMS_BASE_URL;
	if (typeof path === 'string') {
		endpoint += path;
	} else {
		const queryParamsString = qs.stringify(path.queryParams);
		endpoint += `${path.path}?${queryParamsString}`;
	}

	const response = await fetch(endpoint, { ...options, headers });

	if (!response.ok) {
		throw new Error(`HTTP error! status: ${response.status}`);
	}

	const data = await response.json();

	return data as PathResponses[Path];
};
