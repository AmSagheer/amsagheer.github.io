// Supabase object names must be plain ASCII, so the original name (Arabic
// included) is stored as base64url after a timestamp.
export function toKey(name: string, now = Date.now()) {
  const bytes = new TextEncoder().encode(name);
  const b64 = btoa(String.fromCharCode(...bytes));
  return `${now}.${b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')}`;
}
export function fromKey(key: string) {
  try {
    const b64 = key.slice(key.indexOf('.') + 1).replace(/-/g, '+').replace(/_/g, '/');
    return new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)));
  } catch {
    return key;
  }
}
