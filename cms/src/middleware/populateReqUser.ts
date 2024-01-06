import { PayloadHandler } from 'payload/config';

export const populateReqUser: PayloadHandler = async (req, res, next) => {
	const sub = req.oidc.idTokenClaims?.sub;

	if (!sub) {
		return next();
	}

	const {
		docs: [user],
	} = await req.payload.find({
		collection: 'users',
		where: {
			sub: {
				equals: sub,
			},
		},
		limit: 1,
	});

	req.user = user;

	return next();
};
