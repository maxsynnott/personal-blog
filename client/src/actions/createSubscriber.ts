'use server';

import { resend } from '@/clients/resend';
import { config } from '@/config';
import { z } from 'zod';

const audienceId = config.services.email.audiences.subscribers.id;

const schema = z.object({ email: z.string().email() });

type CreateSubscriberState =
	| {
			error: {
				message: string;
			};
	  }
	| { success: true }
	| null;

export const createSubscriber = async (
	prevState: CreateSubscriberState,
	formData: FormData
): Promise<CreateSubscriberState> => {
	const { email } = schema.parse({ email: formData.get('email') });

	const response = await resend.contacts.create({
		audienceId,
		email,
	});

	if (response.error) {
		return {
			error: {
				message: 'Something went wrong. Please try again.',
			},
		};
	}

	return { success: true };
};
