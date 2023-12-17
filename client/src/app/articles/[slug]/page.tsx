import { BlocksRenderer } from '@strapi/blocks-react-renderer';

export default async function Page({ params }: { params: { slug: string } }) {
	const response = await fetch(
		`http://127.0.0.1:1337/api/articles?filters[slug][$eq]=${params.slug}`,
		{
			headers: {
				Authorization: `Bearer ${process.env.STRAPI_API_KEY}`,
			},
		},
	);

	if (!response.ok) {
		throw new Error('Failed to fetch article');
	}

	const {
		data,
	}: {
		data: {
			id: number;
			attributes: { slug: string; title: string; content: any };
		}[];
	} = await response.json();

	const article = data[0];

	return (
		<div>
			<h1>{article.attributes.title}</h1>
			<BlocksRenderer content={article.attributes.content} />;
		</div>
	);
}

export async function generateStaticParams() {
	const response = await fetch(
		`http://127.0.0.1:1337/api/articles?fields[0]=slug`,
		{
			headers: {
				Authorization: `Bearer ${process.env.STRAPI_API_KEY}`,
			},
		},
	);

	if (!response.ok) {
		throw new Error('Failed to fetch article');
	}

	const { data }: { data: { id: number; attributes: { slug: string } }[] } =
		await response.json();

	return data.map((article) => ({
		slug: article.attributes.slug,
	}));
}
