// Rules for posting to the meme wall, kept in one browser-safe place so the
// form and the database agree. The database enforces the same limits again.

export const HANDLE_MAX = 24;
export const CAPTION_MAX = 120;
export const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;
export const OK_TYPES = ["image/png", "image/jpeg", "image/webp"];

export type PostInput = { handle: string; caption: string; type: string; size: number };

/** Returns the message to show the visitor, or null when the post is allowed. */
export function validatePost(p: PostInput): string | null {
  const name = p.handle.trim();
  if (name.length < 1 || name.length > HANDLE_MAX) return `Your name can be 1 to ${HANDLE_MAX} characters.`;
  if (!OK_TYPES.includes(p.type)) return "Use a png, jpg or webp picture.";
  if (p.size > MAX_UPLOAD_BYTES) return "That picture is too big. Keep it under 8MB.";
  if (p.caption.length > CAPTION_MAX) return `Keep the caption under ${CAPTION_MAX} characters.`;
  return null;
}
