/** Frontmatter may use a single schema type, comma-separated types, or a list. */
export function normalizeSchemaTypes(schema?: string | string[]): string[] {
  if (schema === undefined) return [];
  const raw = Array.isArray(schema) ? schema : [schema];
  return raw
    .flatMap((part) => part.split(','))
    .map((s) => s.trim())
    .filter(Boolean);
}