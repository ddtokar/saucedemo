/** Parses a displayed price such as "$29.99" into integer cents, avoiding floating-point arithmetic. */
export function parsePriceToCents(text: string): number {
  const match = /^\$(\d+)\.(\d{2})$/.exec(text.trim());
  if (!match) {
    throw new Error(`Unable to parse price: "${text}"`);
  }
  return Number(match[1]) * 100 + Number(match[2]);
}
