import './globals.css';
import { Metadata } from 'next';
import { Jura } from 'next/font/google';
import { Header } from '@/components/Header';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/react';

const juraFont = Jura({ subsets: ['latin'] });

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
			<body className={juraFont.className}>
				<Header />
				{children}

				<SpeedInsights />
				<Analytics />
			</body>
		</html>
	);
}
