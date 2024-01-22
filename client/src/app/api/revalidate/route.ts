import { getEnvVar } from '@/utilities/getEnvVar';
import { revalidateTag } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';

const REVALIDATE_API_TOKEN = getEnvVar('REVALIDATE_API_TOKEN');

// TODO: Refactor to correctly return errors with appropriate status codes
export async function POST(req: NextRequest) {
	const token = req.headers.get('authorization') ?? {};
	if (token !== `Bearer ${REVALIDATE_API_TOKEN}`) {
		return NextResponse.json({
			revalidated: false,
			error: 'Invalid token',
		});
	}

	const { tags }: { tags?: string[] } = await req.json();
	if (!tags) {
		return NextResponse.json({
			revalidated: false,
			error: 'No tags provided',
		});
	}

	await Promise.all(
		tags.map((tag) => {
			revalidateTag(tag);
			console.log(`Revalidated tag: ${tag}`);
		}),
	);

	return Response.json({ revalidated: true, tags });
}
