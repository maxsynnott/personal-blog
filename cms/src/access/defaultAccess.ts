import { isAdmin } from './isAdmin';

export const defaultAccess = {
	admin: isAdmin as (args?: any) => boolean,
	create: isAdmin,
	delete: isAdmin,
	read: isAdmin,
	readVersions: isAdmin,
	unlock: isAdmin,
	update: isAdmin,
};
