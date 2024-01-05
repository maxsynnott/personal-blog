import { cms } from '@/clients/cms';
import { PostListItem } from '@/app/posts/components/PostListItem';

// TODO: Implement pagination logic
export default async function Page() {
	const { docs: posts } = await cms.posts.findMany();

	return (
		<div className="px-6">
			<div className="py-16">
				<h1 className="text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
					From the blog
				</h1>
				<p className="mt-2 text-lg text-muted-foreground">
					Maybe you'll find something interesting?
				</p>
			</div>

			<ul>
				{posts.map((post) => (
					<PostListItem key={post.id} post={post} />
				))}
			</ul>
		</div>
	);
}
