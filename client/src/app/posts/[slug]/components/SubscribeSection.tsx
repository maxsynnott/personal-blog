'use client';

import { createSubscriber } from '@/actions/createSubscriber';
import { verifyContactSubscribed } from '@/actions/verifyContactSubscribed';
import { SubmitButton } from '@/components/ui/SubmitButton';
import { Flex, TextField, Text, Box } from '@radix-ui/themes';
import { FC, useEffect, useState } from 'react';
import { useFormState } from 'react-dom';
import { z } from 'zod';

const CONTACT_ID_LOCAL_STORAGE_KEY = 'emailContactId';

const ContactIdSchema = z.string().nullable();

export const SubscribeSection: FC = () => {
	const [state, formAction] = useFormState(createSubscriber, null);
	const [subscribeSectionHidden, setSubscribeSectionHidden] = useState(true);
	const [errorMessage, setErrorMessage] = useState<string | null>(null);

	useEffect(() => {
		const localStorageValue = localStorage.getItem(
			CONTACT_ID_LOCAL_STORAGE_KEY,
		);
		const contactId = ContactIdSchema.parse(localStorageValue);

		if (contactId) {
			verifyContactSubscribed(contactId).then((isSubscribed) => {
				setSubscribeSectionHidden(isSubscribed);
			});
		} else {
			setSubscribeSectionHidden(false);
		}
	}, []);

	useEffect(() => {
		if (!state) return;

		if (state.success) {
			setSubscribeSectionHidden(true);
			const contactId = state.data.contactId;
			localStorage.setItem(CONTACT_ID_LOCAL_STORAGE_KEY, contactId);
		} else {
			setErrorMessage(state.error.message);
		}
	}, [state]);

	if (subscribeSectionHidden) return null;

	return (
		<Box mx="auto">
			<Text as="p" size="1" weight="light">
				Enjoyed that post? Subscribe now to get notified when I post
				more.
			</Text>

			<Flex asChild gap="1" align="center" pt="2">
				<form action={formAction}>
					<Box asChild grow="1">
						<TextField.Root>
							<TextField.Input
								name="email"
								type="email"
								placeholder="Enter your email"
								required
								size="3"
							/>
						</TextField.Root>
					</Box>

					<SubmitButton color="green" size="3">
						Subscribe
					</SubmitButton>
				</form>
			</Flex>

			{errorMessage && (
				<Text as="p" size="1" weight="light" color="red">
					{errorMessage}
				</Text>
			)}
		</Box>
	);
};
