import axios from 'axios';

export const cmsAxiosClient = axios.create({
	baseURL: process.env.STRAPI_API_BASE_URL ?? 'http://localhost:1337/api',
	headers: {
		Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
	},
});
