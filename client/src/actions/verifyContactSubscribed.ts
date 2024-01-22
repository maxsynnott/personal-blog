'use server';

import { resend } from '@/clients/resend';
import { config } from '@/config';

export const verifyContactSubscribed = async (
	contactId: string,
): Promise<boolean> => {
	const response = await resend.contacts.get({
		audienceId: config.services.email.audiences.subscribers.id,
		id: contactId,
	});

	const subscribed = Boolean(response.data);

	return subscribed;
};
