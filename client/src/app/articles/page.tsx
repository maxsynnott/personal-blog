export default async function Page() {
	const response = await fetch(
		`http://127.0.0.1:1337/api/articles?fields[0]=slug&fields[1]=title`,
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
	}: { data: { id: number; attributes: { slug: string; title: string } }[] } =
		await response.json();

	return (
		<div>
			<h1>Articles</h1>
			<ul>
				{data.map((article) => (
					<li key={article.attributes.slug}>
						<a href={`/articles/${article.attributes.slug}`}>
							{article.attributes.title}
						</a>
					</li>
				))}
			</ul>
		</div>
	);
}
