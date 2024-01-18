import { cms } from '@/clients/cms';
import { cx } from 'class-variance-authority';
import * as Separator from '@/components/radix/SeparatorPrimitive';
import { PostCard } from './components/PostCard';
import { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'All Posts',
};

// TODO: Implement pagination logic
export default async function Page() {
	const { docs: posts } = await cms.posts.findMany();

	return (
		<div
			className={cx(['flex', 'flex-col', 'px-12', 'space-y-16', 'pb-16'])}
		>
			<div className={cx(['pt-16', 'md:pt-32'])}>
				<h1 className={cx(['text-4xl', 'font-bold'])}>From the blog</h1>
				<h2 className={cx(['text-primary-light', 'text-xl'])}>
					Maybe you'll find something interesting?
				</h2>
			</div>

			<Separator.Root
				className={cx(['h-px', 'w-full', 'bg-slate-200'])}
			/>

			<div
				className={cx([
					'grid',
					'grid-cols-1',
					'md:grid-cols-2',
					'lg:grid-cols-3',
					'gap-x-12',
					'gap-y-16',
					'md:gap-y-24',
				])}
			>
				{posts.map((post) => {
					return <PostCard key={post.id} post={post} />;
				})}
			</div>
		</div>
	);
}
