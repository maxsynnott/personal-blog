type Props = {
	title: string;
};

export const PostTitle = ({ title }: Props) => {
	return (
		<div className="bg-gray-100 py-8">
			<h1 className="text-5xl text-center">{title}</h1>
		</div>
	);
};
