import { SubscriberMap } from '@strapi/database/dist/lifecycles/types';

const isProduction = process.env.NODE_ENV === 'production';

const invalidateClientCmsCache = async () => {
	if (isProduction) {
		console.log('Invalidating client CMS cache');
		await fetch(`${process.env.CLIENT_API_BASE_URL}/revalidate`, {
			method: 'POST',
			headers: {
				authorization: `Bearer ${process.env.REVALIDATE_API_TOKEN}`,
			},
			body: JSON.stringify({ tag: 'cms' }),
		});
	}
};

const subscriberMap: SubscriberMap = {
	afterCreate: invalidateClientCmsCache,
	afterCreateMany: invalidateClientCmsCache,
	afterUpdate: invalidateClientCmsCache,
	afterUpdateMany: invalidateClientCmsCache,
};

module.exports = subscriberMap;
