import { cms } from '@/clients/cms';
import { PostListItem } from '@/app/posts/components/PostListItem';

// TODO: Implement pagination logic
export default async function Page() {
	const { docs: posts } = await cms.posts.findMany();

	return (
		<div>
			<h1>Posts</h1>
			<ul>
				{posts.map((post) => (
					<PostListItem key={post.id} post={post} />
				))}
			</ul>
		</div>
	);
}
