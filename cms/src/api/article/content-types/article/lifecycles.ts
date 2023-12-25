import {
	SubscriberMap,
	SubscriberFn,
} from '@strapi/database/dist/lifecycles/types';

const invalidateClientCacheTags: SubscriberFn = async (event) => {
	// * Result is only included on after events and therefore this check is required for the following type casting
	if (!['afterCreate', 'afterUpdate'].includes(event.action)) return;

	if (event.model.singularName === 'article') {
		const slug = (event as unknown as { result: { slug: string } }).result
			.slug;

		const tags = ['articles', `articles/${slug}`];

		await fetch(`${process.env.CLIENT_API_BASE_URL}/revalidate`, {
			method: 'POST',
			headers: {
				authorization: `Bearer ${process.env.REVALIDATE_API_TOKEN}`,
			},
			body: JSON.stringify({ tags }),
		});
	}
};

const subscriberMap: SubscriberMap = {
	afterCreate: invalidateClientCacheTags,
	afterUpdate: invalidateClientCacheTags,
};

module.exports = subscriberMap;
