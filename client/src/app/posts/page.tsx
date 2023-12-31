import { cmsClient } from '@/clients/cms';
import { PostListItem } from '@/components/PostListItem';

export default async function Page() {
	const { docs: posts } = await cmsClient.getPosts();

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
