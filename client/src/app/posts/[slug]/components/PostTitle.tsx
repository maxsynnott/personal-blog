import { cx } from 'class-variance-authority';

type Props = {
	title: string;
};

export const PostTitle = ({ title }: Props) => {
	return <h1 className={cx(['text-4xl', 'font-bold'])}>{title}</h1>;
};
