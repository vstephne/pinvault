import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/session';

const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000';

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const code = searchParams.get('code');
  const state = searchParams.get('state');
  const error = searchParams.get('error');

  if (error) {
    return NextResponse.redirect(`${appUrl}/connect?error=amazon_denied`);
  }

  const session = await getSession();

  // Verify CSRF state
  if (!state || state !== session.oauthState) {
    return NextResponse.redirect(`${appUrl}/connect?error=invalid_state`);
  }

  if (!code) {
    return NextResponse.redirect(`${appUrl}/connect?error=no_code`);
  }

  try {
    // Exchange authorization code for access token
    const tokenRes = await fetch('https://api.amazon.com/auth/o2/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        code,
        redirect_uri: `${appUrl}/api/oauth/amazon/callback`,
        client_id: process.env.AMAZON_CLIENT_ID ?? '',
        client_secret: process.env.AMAZON_CLIENT_SECRET ?? '',
      }),
    });

    if (!tokenRes.ok) {
      throw new Error(`Token exchange failed: ${tokenRes.status}`);
    }

    const tokenData = await tokenRes.json();

    // Fetch user profile using the access token
    const profileRes = await fetch('https://api.amazon.com/user/profile', {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });

    const profile = profileRes.ok ? await profileRes.json() : {};

    // Store in encrypted session vault
    session.amazon = {
      accessToken: tokenData.access_token,
      expiresAt: Date.now() + tokenData.expires_in * 1000,
      name: profile.name ?? 'Amazon User',
      email: profile.email,
      connectedAt: Date.now(),
      scopes: ['profile'],
    };
    session.oauthState = undefined;
    await session.save();

    return NextResponse.redirect(`${appUrl}/vault?connected=amazon`);
  } catch {
    return NextResponse.redirect(`${appUrl}/connect?error=amazon_failed`);
  }
}
