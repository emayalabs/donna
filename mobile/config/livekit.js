// LiveKit connection config — values come from mobile/.env (EXPO_PUBLIC_* prefix).
//
// For local/dev testing: set EXPO_PUBLIC_LIVEKIT_URL + EXPO_PUBLIC_DEV_TOKEN
// from a LiveKit Cloud sandbox or `livekit-cli create-token`.
// For production: set EXPO_PUBLIC_TOKEN_ENDPOINT; fetchToken() will prefer it.

export const LIVEKIT_URL = process.env.EXPO_PUBLIC_LIVEKIT_URL ?? "";
export const TOKEN_ENDPOINT = process.env.EXPO_PUBLIC_TOKEN_ENDPOINT || null;
export const DEV_TOKEN = process.env.EXPO_PUBLIC_DEV_TOKEN ?? "";
export const USER_IDENTITY =
  process.env.EXPO_PUBLIC_USER_IDENTITY ?? "donna-user";

// Generate a fresh room name each cold start so LiveKit always dispatches a new
// agent job. Reusing the same room name across restarts leaves the room in a
// "tainted" state after a worker crash and blocks re-dispatch.
const _sessionId = Math.random().toString(36).slice(2, 9);
const _roomPrefix = process.env.EXPO_PUBLIC_ROOM_NAME ?? "donna";
export const ROOM_NAME = `${_roomPrefix}-${_sessionId}`;

/**
 * Resolve a LiveKit access token.
 * @param {{ room?: string, identity?: string }} opts
 * @returns {Promise<string>}
 */
export async function fetchToken({
  room = ROOM_NAME,
  identity = USER_IDENTITY,
} = {}) {
  console.log(
    "[Donna] fetchToken — room:",
    room,
    "  identity:",
    identity,
    "  session:",
    _sessionId,
  );
  console.log("[Donna] LIVEKIT_URL:", LIVEKIT_URL || "⚠ NOT SET");

  if (TOKEN_ENDPOINT) {
    console.log("[Donna] Requesting token from endpoint:", TOKEN_ENDPOINT);
    let res;
    try {
      res = await fetch(TOKEN_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ room, identity }),
      });
    } catch (err) {
      console.error(
        "[Donna] Token fetch network error (is the backend reachable?):",
        err.message,
      );
      throw err;
    }
    console.log("[Donna] Token endpoint response status:", res.status);
    if (!res.ok) {
      const body = await res.text().catch(() => "");
      console.error("[Donna] Token endpoint error body:", body);
      throw new Error(`Token endpoint returned ${res.status}: ${body}`);
    }
    const data = await res.json();
    console.log(
      "[Donna] Token received ✓ (livekit_url from server:",
      data.livekit_url,
      ")",
    );
    return data.token;
  }

  if (DEV_TOKEN) {
    console.log("[Donna] Using EXPO_PUBLIC_DEV_TOKEN (static dev token)");
    return DEV_TOKEN;
  }

  const msg =
    "No LiveKit token available. Set EXPO_PUBLIC_TOKEN_ENDPOINT or EXPO_PUBLIC_DEV_TOKEN in mobile/.env.";
  console.error("[Donna]", msg);
  throw new Error(msg);
}
