import { NextResponse } from 'next/server';
import { getSession } from '@/lib/session';
import { randomBytes } from 'crypto';

export async function GET() {
  const session = await getSession();

  // CSRF state token — stored in vault, verified on callback
  const state = randomBytes(16).toString('hex');
  session.oauthState = state;
  await session.save();

  const params = new URLSearchParams({
    client_id: process.env.AMAZON_CLIENT_ID ?? '',
    scope: 'profile',
    response_type: 'code',
    redirect_uri: `${process.env.NEXT_PUBLIC_APP_URL}/api/oauth/amazon/callback`,
    state,
  });

  // Redirect user to Amazon's Login with Amazon (LWA) authorization endpoint
  return NextResponse.redirect(
    `https://www.amazon.com/ap/oa?${params.toString()}`,
  );
}
