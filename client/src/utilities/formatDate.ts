import { DateFormat } from '@/enums';
import 'client-only';
import dayjs from 'dayjs';

export const formatDate = (
	dateString: string,
	dateFormat: string | DateFormat = DateFormat.LONG,
) => dayjs(dateString).format(dateFormat);
