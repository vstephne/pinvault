import { NextResponse } from 'next/server';
import { getSession } from '@/lib/session';
import { randomBytes } from 'crypto';

const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000';

export async function GET() {
  const session = await getSession();

  const state = randomBytes(16).toString('hex');
  session.oauthState = state;
  await session.save();

  // If real Walmart credentials are configured, use them.
  // Otherwise, route to the in-app mock consent screen.
  const hasRealCreds =
    process.env.WALMART_CLIENT_ID && process.env.WALMART_CLIENT_SECRET;

  if (hasRealCreds) {
    const params = new URLSearchParams({
      client_id: process.env.WALMART_CLIENT_ID!,
      response_type: 'code',
      redirect_uri: `${appUrl}/api/oauth/walmart/callback`,
      state,
      scope: 'openid profile',
    });
    return NextResponse.redirect(
      `https://www.walmart.com/account/oauth2/authorize?${params.toString()}`,
    );
  }

  // Demo mode: route to the in-app Walmart mock consent screen
  const params = new URLSearchParams({
    client_id: 'pinvault-demo',
    redirect_uri: `${appUrl}/api/oauth/walmart/callback`,
    state,
    scope: 'profile wishlist orders',
    app_name: 'PinVault',
    response_type: 'code',
  });
  return NextResponse.redirect(
    `${appUrl}/mock-oauth/walmart?${params.toString()}`,
  );
}
