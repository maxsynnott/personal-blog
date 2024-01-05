import { DetailedHTMLProps, FC, InputHTMLAttributes } from 'react';
import { styles } from './styles';
import { DefaultComponentProps } from '@/types/types';

type ReactProps = Omit<
	DetailedHTMLProps<InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>,
	'className'
>;

type PrimaryReactProps = Pick<ReactProps, 'type' | 'placeholder'>;

type Props = DefaultComponentProps &
	PrimaryReactProps & {
		otherProps?: Omit<ReactProps, keyof PrimaryReactProps>;
	};

export const Input: FC<Props> = ({
	className,
	type,
	placeholder,
	otherProps,
}) => {
	return (
		<input
			className={styles.input({ className })}
			{...{ ...otherProps, type, placeholder }}
		/>
	);
};
