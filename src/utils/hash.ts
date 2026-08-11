// Lightweight, non-cryptographic hash used only because this app has no
// backend and everything is stored locally in the browser. It is NOT
// secure and must never be reused outside this local demo.
export function simpleHash(value: string): string {
  let hash = 0;

  for (let i = 0; i < value.length; i++) {
    hash = (Math.imul(31, hash) + value.charCodeAt(i)) | 0;
  }

  return `h${hash.toString(36)}`;
}
