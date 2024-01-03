import '../styles/globals.scss';
import { Metadata } from 'next';
import { Header } from '@/components/Header';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/react';
import { cn } from '@/utilities/shadcn';
import { Inter } from 'next/font/google';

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
			<body
				className={cn(
					'min-h-screen bg-background font-sans antialiased',
					interFont.variable
				)}
			>
				<Header />
				{children}

				<SpeedInsights />
				<Analytics />
			</body>
		</html>
	);
}
