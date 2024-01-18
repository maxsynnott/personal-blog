import './globals.scss';
import { Metadata } from 'next';
import { Header } from '@/components/Header';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/react';
import { Inter } from 'next/font/google';
import { cx } from 'class-variance-authority';
import * as TooltipPrimitive from '@/components/radix/TooltipPrimitive';

const interFont = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
	title: 'My Blog',
	description: 'A Blog by Max Ryan Synnott',
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en">
			<body className={cx([interFont.className, 'text-primary'])}>
				<TooltipPrimitive.Provider>
					<Header />

					{children}
				</TooltipPrimitive.Provider>

				<SpeedInsights />
				<Analytics />
			</body>
		</html>
	);
}
