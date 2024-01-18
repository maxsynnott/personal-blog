'use client';

import { DateFormat } from '@/enums';
import { formatDate } from '@/utilities/formatDate';
import { FC } from 'react';

type Props = {
	dateString: string;
	dateFormat?: string | DateFormat;
};

export const FormatDate: FC<Props> = ({ dateString, dateFormat }) =>
	formatDate(dateString, dateFormat);
