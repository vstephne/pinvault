import { getIronSession, type SessionOptions } from 'iron-session';
import { cookies } from 'next/headers';

export interface ConnectedAccount {
  accessToken: string;
  expiresAt: number;
  name: string;
  email?: string;
  avatar?: string;
  connectedAt: number;
  scopes: string[];
}

export interface SessionData {
  amazon?: ConnectedAccount;
  walmart?: ConnectedAccount;
  oauthState?: string;
}

const sessionOptions: SessionOptions = {
  cookieName: 'pinvault_vault',
  password:
    process.env.SESSION_SECRET ??
    'fallback_dev_secret_replace_in_production_32c',
  cookieOptions: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 30, // 30 days
  },
};

export function getSession() {
  return getIronSession<SessionData>(cookies(), sessionOptions);
}
