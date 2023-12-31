import axios from 'axios';

export const invalidateClientCacheHook = async () => {
	// In the future these tags can be dynamically generated based on the content for more fine-grained invalidation
	const tags = ['cms'];

	try {
		await axios.post(
			`${process.env.CLIENT_API_BASE_URL}/revalidate`,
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
