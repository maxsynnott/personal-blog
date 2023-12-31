import qs from 'qs';
import { getEnvVar } from '@/helpers/env';
import { PostDocumentListResponse } from '@/schemas/cms/PostDocumentListResponse';

const CMS_API_BASE_URL = getEnvVar('PAYLOAD_API_BASE_URL');

const DEFAULT_HEADERS = {};

type PathResponses = {
	'/posts': PostDocumentListResponse;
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

	let endpoint = CMS_API_BASE_URL;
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
