import { SubscriberMap } from '@strapi/database/dist/lifecycles/types';

const isProduction = process.env.NODE_ENV === 'production';

const triggerClientRebuild = async () => {
	if (isProduction) {
		console.log('Triggering client rebuild');
		await fetch(process.env.VERCEL_DEPLOY_HOOK_URL);
	}
};

const subscriberMap: SubscriberMap = {
	afterCreate: triggerClientRebuild,
	afterCreateMany: triggerClientRebuild,
	afterUpdate: triggerClientRebuild,
	afterUpdateMany: triggerClientRebuild,
};

module.exports = subscriberMap;
