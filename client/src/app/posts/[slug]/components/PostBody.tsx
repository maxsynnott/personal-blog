type Props = {
	html: string;
};

export const PostBody = ({ html }: Props) => {
	return (
		<div
			className="post-body-container lg:px-64 md:px-16 px-4"
			dangerouslySetInnerHTML={{
				__html: html,
			}}
		/>
	);
};
