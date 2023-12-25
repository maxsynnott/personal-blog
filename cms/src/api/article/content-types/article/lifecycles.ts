import {
	SubscriberMap,
	SubscriberFn,
} from '@strapi/database/dist/lifecycles/types';

const invalidateClientCacheTags: SubscriberFn = async (event) => {
	if (event.model.singularName === 'article') {
		// In the future these tags can be dynamically generated based on the content for more fine-grained invalidation
		const tags = ['cms'];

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
