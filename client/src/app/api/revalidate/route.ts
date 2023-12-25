import { revalidateTag } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';

// TODO: Refactor to correctly return errors with appropriate status codes
export async function POST(req: NextRequest) {
	const token = req.headers.get('authorization') ?? {};
	if (token !== `Bearer ${process.env.REVALIDATE_API_TOKEN}`) {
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

	tags.forEach((tag) => revalidateTag(tag));

	return Response.json({ revalidated: true, tags });
}
