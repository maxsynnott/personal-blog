export const invalidateClientCacheHook = async () => {
	// In the future these tags can be dynamically generated based on the content for more fine-grained invalidation
	const tags = ['cms'];

	try {
		await fetch(`${process.env.CLIENT_API_BASE_URL}/revalidate`, {
			method: 'POST',
			headers: {
				authorization: `Bearer ${process.env.REVALIDATE_API_TOKEN}`,
			},
			body: JSON.stringify({ tags }),
		});
	} catch (error) {
		console.log('Error:');
		console.error(error);
	}
};
