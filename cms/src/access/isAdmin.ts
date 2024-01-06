import { Access } from 'payload/config';

export const isAdmin: Access = ({ req }) => {
	return Boolean(req.user?.roles?.includes('admin'));
};
