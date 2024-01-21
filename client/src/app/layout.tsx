import './globals.scss';
import '@radix-ui/themes/styles.css';
import './theme-config.scss';

import { Metadata } from 'next';
import { Header } from '@/components/Header';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/react';
import { Inter } from 'next/font/google';
import { cx } from 'class-variance-authority';
import * as TooltipPrimitive from '@/components/radix/TooltipPrimitive';
import { Footer } from '@/components/Footer';
import { Theme } from '@radix-ui/themes';
import { ThemeProvider } from '@/components/ThemeProvider';

const interFont = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
	description:
		"Max Synnott's blog is where he writes about programming, travel, DIY, meditation etc. Basically whatever he happens to find interesting at the moment. Take a look and maybe you'll find something interesting too.",
	generator: 'Next.js',
	publisher: 'Max Synnott',
	title: { template: "%s | Max's blog", default: "Max's blog" },
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html suppressHydrationWarning lang="en" className={cx(['h-full'])}>
			<body className={cx([interFont.className, 'h-full'])}>
				<ThemeProvider attribute="class">
					<Theme className={cx(['flex', 'flex-col', 'h-full'])}>
						<Header />

						{children}

						<Footer />
					</Theme>
				</ThemeProvider>

				<SpeedInsights />
				<Analytics />
			</body>
		</html>
	);
}
