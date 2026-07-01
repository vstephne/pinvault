import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/session';

export async function POST(
  _req: NextRequest,
  { params }: { params: { provider: string } },
) {
  const session = await getSession();
  const { provider } = params;

  if (provider === 'amazon') session.amazon = undefined;
  if (provider === 'walmart') session.walmart = undefined;

  await session.save();
  return NextResponse.json({ disconnected: provider });
}
