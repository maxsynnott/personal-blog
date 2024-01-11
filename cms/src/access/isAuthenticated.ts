import { PayloadRequest } from 'payload/types';

export const isAuthenticated = ({ req }: { req: PayloadRequest }) =>
	Boolean(req.user);
