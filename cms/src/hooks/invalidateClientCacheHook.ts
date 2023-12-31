export const invalidateClientCacheHook = async () => {
	await fetch(`${process.env.CLIENT_API_BASE_URL}/revalidate`, {
		method: 'POST',
		headers: {
			authorization: `Bearer ${process.env.REVALIDATE_API_TOKEN}`,
		},
		body: JSON.stringify({ tags: ['cms'] }),
	});
};
