/** Placeholder markers used in content that has not been confirmed yet. */
const PLACEHOLDER = /【待補】|【待確認】|\[TBD\]|\[To be confirmed\]|TODO/i;

export function isPlaceholder(value?: string | null): boolean {
  if (value == null) return true;
  const v = value.trim();
  return v === '' || PLACEHOLDER.test(v);
}

/** Drop sentences (split on 。！？ and line breaks) that mention a placeholder, so unconfirmed copy is not shown. */
export function withoutPlaceholderSentences(value?: string | null): string {
  if (!value) return '';
  return value
    .split('\n')
    .map((line) => (line.match(/[^。！？]*[。！？]|[^.!?]*[.!?](?=\s|$)|.+$/g) ?? []).filter((s) => s && !PLACEHOLDER.test(s)).join(''))
    .filter((line) => line.trim() !== '')
    .join('\n')
    .trim();
}
