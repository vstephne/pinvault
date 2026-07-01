import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/session';

const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000';

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const code = searchParams.get('code');
  const state = searchParams.get('state');
  const error = searchParams.get('error');

  if (error) {
    return NextResponse.redirect(`${appUrl}/connect?error=walmart_denied`);
  }

  const session = await getSession();

  if (!state || state !== session.oauthState) {
    return NextResponse.redirect(`${appUrl}/connect?error=invalid_state`);
  }

  if (!code) {
    return NextResponse.redirect(`${appUrl}/connect?error=no_code`);
  }

  try {
    const hasRealCreds =
      process.env.WALMART_CLIENT_ID && process.env.WALMART_CLIENT_SECRET;

    let name = 'Walmart Shopper';
    let email: string | undefined;
    let accessToken: string;

    if (hasRealCreds) {
      // Real Walmart OAuth token exchange
      const tokenRes = await fetch(
        'https://marketplace.walmartapis.com/v3/token',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            Authorization: `Basic ${Buffer.from(
              `${process.env.WALMART_CLIENT_ID}:${process.env.WALMART_CLIENT_SECRET}`,
            ).toString('base64')}`,
          },
          body: new URLSearchParams({
            grant_type: 'authorization_code',
            code,
            redirect_uri: `${appUrl}/api/oauth/walmart/callback`,
          }),
        },
      );

      if (!tokenRes.ok) throw new Error('Walmart token exchange failed');
      const tokenData = await tokenRes.json();
      accessToken = tokenData.access_token;
    } else {
      // Demo mode: the mock consent screen passed a demo code
      accessToken = `walmart_demo_token_${code}`;
      name = 'Demo Walmart Shopper';
      email = 'shopper@demo.walmart.com';
    }

    session.walmart = {
      accessToken,
      expiresAt: Date.now() + 3600 * 1000,
      name,
      email,
      connectedAt: Date.now(),
      scopes: ['profile', 'wishlist', 'orders'],
    };
    session.oauthState = undefined;
    await session.save();

    return NextResponse.redirect(`${appUrl}/vault?connected=walmart`);
  } catch {
    return NextResponse.redirect(`${appUrl}/connect?error=walmart_failed`);
  }
}
