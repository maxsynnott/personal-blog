import { revalidateTag } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
	const { tag }: { tag?: string } = await req.json();
	if (!tag) {
		return NextResponse.json({
			revalidated: false,
			error: 'No tag provided',
		});
	}

	revalidateTag(tag);
	return Response.json({ revalidated: true });
}
