export function isValidHex(str: string): boolean {
  return /^#[0-9A-Fa-f]{6}$/.test(str);
}
