import { PayloadHandler } from 'payload/config';

export const requireAuthenticated: PayloadHandler = (req, res, next) => {
	console.log(req.oidc.idTokenClaims);
	if (!req.user) {
		return next(new Error('Unauthenticated'));
	}

	return next();
};
