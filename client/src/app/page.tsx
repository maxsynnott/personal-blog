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
			<div className={cx(['flex', 'flex-col', 'max-w-xl'])}>
				<h2 className={cx(['text-2xl', 'font-bold'])}>
					Welcome to the personal website of
				</h2>

				<h1
					className={cx([
						'font-extrabold',
						'text-6xl',
						'text-transparent',
						'bg-gradient-to-r',
						'from-sky-500',
						'to-purple-500',
						'bg-clip-text',
					])}
				>
					MAX SYNNOTT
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
					I might post some photography too.
					<br />I don't know, it's my website, I'm just going to do
					whatever I find interesting.
					<br />
					Maybe you'll find something interesting too?
					<span className={cx(['text-3xl', 'font-bold'])}>
						¯\_(ツ)_/¯
					</span>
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
