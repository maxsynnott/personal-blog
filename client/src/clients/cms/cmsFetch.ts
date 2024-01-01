import qs from 'qs';
import { getEnvVar } from '@/utilities/getEnvVar';
import { CollectionName } from '@/types/types';

const CMS_API_BASE_URL = getEnvVar('PAYLOAD_API_BASE_URL');

const DEFAULT_HEADERS = {};

type Path = `/${CollectionName}`;

type CmsFetchOptions = Omit<RequestInit, 'body'> & { body?: Record<any, any> };

type BuildPathOptions = {
	path: Path;
	queryParams?: Record<any, any>;
};

const buildPath = ({ path, queryParams }: BuildPathOptions) => {
	if (!queryParams) return path;

	const queryParamsString = qs.stringify(queryParams, {
		addQueryPrefix: true,
	});
	return `${path}${queryParamsString}`;
};

export const cmsFetch = async (
	pathOrOptions: Path | BuildPathOptions,
	options: CmsFetchOptions = {}
) => {
	const buildPathOptions =
		typeof pathOrOptions === 'string'
			? { path: pathOrOptions }
			: pathOrOptions;

	const path = buildPath(buildPathOptions);
	const endpoint = CMS_API_BASE_URL + path;

	const headers = {
		...DEFAULT_HEADERS,
		...options.headers,
	};

	const body = options.body ? JSON.stringify(options.body) : undefined;

	const fetchOptions: RequestInit = {
		...options,
		headers,
		body,
	};

	const response = await fetch(endpoint, fetchOptions);

	if (!response.ok) {
		throw new Error(`HTTP error! status: ${response.status}`);
	}

	const data = await response.json();

	return data;
};
