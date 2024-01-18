import dayjs from 'dayjs';

export enum DateFormat {
	LONG = 'MMMM D, YYYY',
	LONG_WITH_TIME = 'MMMM D, YYYY h:mm A',
	SHORT = 'MMM D, YYYY',
}

export const formatDate = (
	dateString: string,
	dateFormat: string | DateFormat = DateFormat.LONG
) => dayjs(dateString).format(dateFormat);
