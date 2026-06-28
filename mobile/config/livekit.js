// LiveKit connection config — values come from mobile/.env (EXPO_PUBLIC_* prefix).
//
// For local/dev testing: set EXPO_PUBLIC_LIVEKIT_URL + EXPO_PUBLIC_DEV_TOKEN
// from a LiveKit Cloud sandbox or `livekit-cli create-token`.
// For production: set EXPO_PUBLIC_TOKEN_ENDPOINT; fetchToken() will prefer it.

export const LIVEKIT_URL = process.env.EXPO_PUBLIC_LIVEKIT_URL ?? '';
export const TOKEN_ENDPOINT = process.env.EXPO_PUBLIC_TOKEN_ENDPOINT || null;
export const DEV_TOKEN = process.env.EXPO_PUBLIC_DEV_TOKEN ?? '';
export const ROOM_NAME = process.env.EXPO_PUBLIC_ROOM_NAME ?? 'donna';
export const USER_IDENTITY = process.env.EXPO_PUBLIC_USER_IDENTITY ?? 'donna-user';

/**
 * Resolve a LiveKit access token.
 * @param {{ room?: string, identity?: string }} opts
 * @returns {Promise<string>}
 */
export async function fetchToken({ room = ROOM_NAME, identity = USER_IDENTITY } = {}) {
  if (TOKEN_ENDPOINT) {
    const res = await fetch(TOKEN_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ room, identity }),
    });
    if (!res.ok) {
      throw new Error(`Token endpoint returned ${res.status}`);
    }
    const data = await res.json();
    return data.token;
  }

  if (DEV_TOKEN) {
    return DEV_TOKEN;
  }

  throw new Error(
    'No LiveKit token available. Set EXPO_PUBLIC_TOKEN_ENDPOINT or EXPO_PUBLIC_DEV_TOKEN in mobile/.env.'
  );
}
