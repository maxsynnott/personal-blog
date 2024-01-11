import { AccessArgs } from 'payload/config';

export const isAdmin = ({ req }: AccessArgs) => {
	return Boolean(req.user?.roles?.includes('admin'));
};
