import { cx } from 'class-variance-authority';
import { Metadata } from 'next';
import Link from 'next/link';

export default function Page() {
	return (
		<div
			className={cx([
				'mx-auto',
				'w-fit',
				'lg:px-64',
				'md:px-16',
				'px-4',
				'mt-8',
			])}
		>
			<h1 className={cx(['text-3xl', 'mb-8'])}>Welcome to my blog.</h1>

			<p>Hi, I'm Max.</p>

			<p className={cx(['my-6'])}>
				Here I write about programming, travel, DIY, meditation etc.
				etc. <br />
				Basically whatever I find interesting.
			</p>

			<p>Maybe you'll find something interesting too?</p>

			<Link href="/posts" className={cx(['text-blue-500'])}>
				View posts
			</Link>
		</div>
	);
}
