import { cx } from 'class-variance-authority';
import { Metadata } from 'next';
import Link from 'next/link';

export default function Page() {
	return (
		<div
			className={cx([
				'flex-1',
				'flex',
				'flex-col',
				'justify-center',
				'items-center',
				'px-4',
			])}
		>
			<div className={cx(['flex', 'flex-col'])}>
				<h2 className={cx(['text-3xl', 'font-bold'])}>Welcome to</h2>

				<h1
					className={cx([
						'font-extrabold',
						'text-7xl',
						'text-transparent',
						'bg-gradient-to-r',
						'from-sky-500',
						'to-purple-500',
						'bg-clip-text',
					])}
				>
					MAX'S BLOG
				</h1>

				<p className={cx(['pt-6', 'font-medium'])}>
					Here I will write about
				</p>

				<ul
					className={cx([
						'flex',
						'md:flex-row',
						'flex-col',
						'md:space-x-6',
						'space-x-0',
						'font-extrabold',
						'pb-6',
					])}
				>
					<li className={cx(['text-blue-500'])}>Programming</li>
					<li className={cx(['text-pink-500'])}>Travel</li>
					<li className={cx(['text-yellow-500'])}>DIY</li>
					<li className={cx(['text-orange-500'])}>Sports</li>
					<li className={cx(['text-green-500'])}>Adventure</li>
					<li className={cx(['text-slate-500'])}>and more...</li>
				</ul>

				<p className={cx(['font-medium'])}>
					Basically whatever I find interesting. Maybe you'll find
					something interesting too?
				</p>

				<Link
					href="/posts"
					className={cx([
						'bg-blue-500',
						'hover:bg-blue-400',
						'py-2',
						'px-3',
						'rounded-lg',
						'text-white',
						'text-md',
						'mt-2',
						'w-fit',
					])}
				>
					View posts
				</Link>
			</div>
		</div>
	);
}
