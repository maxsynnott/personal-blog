import { cmsClient } from '@/clients/cms';
import { ArticleListItem } from '@/components/ArticleListItem';

export default async function Page() {
	const { data: articleResponses } = await cmsClient.getArticles();

	return (
		<div>
			<h1>Articles</h1>
			<ul>
				{articleResponses.map((articleResponse) => (
					<ArticleListItem
						key={articleResponse.id}
						articleResponse={articleResponse}
					/>
				))}
			</ul>
		</div>
	);
}
