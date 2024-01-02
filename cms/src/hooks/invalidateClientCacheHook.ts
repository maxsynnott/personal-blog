import axios from 'axios';
import { CLIENT_API_BASE_URL } from '../constants';

export const invalidateClientCacheHook = async () => {
	// In the future these tags can be dynamically generated based on the content for more fine-grained invalidation
	const tags = ['cms'];

	try {
		await axios.post(
			`${CLIENT_API_BASE_URL}/revalidate`,
			{ tags },
			{
				headers: {
					authorization: `Bearer ${process.env.REVALIDATE_API_TOKEN}`,
				},
			}
		);
	} catch (error) {
		console.log('Error:');
		console.error(error);
	}
};
