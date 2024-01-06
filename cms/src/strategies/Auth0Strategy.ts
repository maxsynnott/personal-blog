import type { StrategyCreated } from 'passport';
import { Payload } from 'payload';
import { Request } from 'express';

export class Auth0Strategy {
	collectionName = 'users';
	name = 'auth0';
	payload: Payload;

	constructor(payload: Payload) {
		this.payload = payload;
	}

	async authenticate(
		this: StrategyCreated<this>,
		req: Request,
		options?: any
	) {
		const sub = req.oidc.idTokenClaims?.sub;
		if (!sub) {
			return this.fail('No sub');
		}

		const {
			docs: [user],
		} = await this.payload.find({
			collection: 'users',
			where: {
				sub: {
					equals: sub,
				},
			},
			limit: 1,
		});

		if (!user) {
			return this.fail('No user');
		}

		this.success({
			...user,
			collection: this.collectionName,
			strategy: `${this.collectionName}-auth0`,
		});
	}
}
