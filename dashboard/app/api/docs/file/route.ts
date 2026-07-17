import { NextRequest, NextResponse } from 'next/server';
import { readDoc } from '@/lib/docs-tree';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const file = searchParams.get('path');
  if (!file) {
    return NextResponse.json({ error: 'path required' }, { status: 400 });
  }
  try {
    const content = await readDoc(file);
    return NextResponse.json({ content });
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'unknown error';
    return NextResponse.json({ error: msg }, { status: 400 });
  }
}
