import { auth } from 'express-openid-connect';
import payload from 'payload';
import { IdTokenClaims } from '../schemas/OAuthIdTokenClaims';
import { getEnvVar } from '../utilities/getEnvVar';
import * as jose from 'jose';

export const auth0Middleware = auth({
	authRequired: false,
	idpLogout: true,
	auth0Logout: true,
	baseURL: `${getEnvVar('PAYLOAD_PUBLIC_SERVER_BASE_URL')}`,
	clientID: getEnvVar('OIDC_CLIENT_ID'),
	clientSecret: getEnvVar('OIDC_CLIENT_SECRET'),
	issuerBaseURL: getEnvVar('OIDC_ISSUER_BASE_URL'),
	secret: getEnvVar('PAYLOAD_SECRET'),
	routes: {
		login: '/api/auth/init',
		callback: '/api/auth/callback',
		logout: '/api/auth/logout',
	},
	session: {
		name: 'payload-token',
	},
	afterCallback: async (req, res, session, decodedState) => {
		const claims = jose.decodeJwt(session.id_token);
		const { email, sub, name } = IdTokenClaims.parse(claims);

		const response = await payload.find({
			collection: 'users',
			where: {
				sub: {
					equals: sub,
				},
			},
			limit: 1,
		});
		const user = response.docs?.[0];
		if (user) return session;

		const {
			docs: [existingUserWithEmail],
		} = await payload.find({
			collection: 'users',
			where: {
				email: {
					equals: email,
				},
			},
			limit: 1,
		});

		// TODO: Implement account merging
		if (existingUserWithEmail) {
			throw new Error('Email already taken');
		}

		await payload.create({
			collection: 'users',
			data: {
				email,
				sub,
				displayName: name,
			},
		});

		return session;
	},
});
