import { NextResponse } from 'next/server';
import { getSession } from '@/lib/session';

export async function GET() {
  const session = await getSession();
  return NextResponse.json({
    amazon: session.amazon
      ? {
          name: session.amazon.name,
          email: session.amazon.email,
          connectedAt: session.amazon.connectedAt,
          expiresAt: session.amazon.expiresAt,
          scopes: session.amazon.scopes,
        }
      : null,
    walmart: session.walmart
      ? {
          name: session.walmart.name,
          email: session.walmart.email,
          connectedAt: session.walmart.connectedAt,
          expiresAt: session.walmart.expiresAt,
          scopes: session.walmart.scopes,
        }
      : null,
  });
}
