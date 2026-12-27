/** Frontmatter may use a single schema type or a list. */
export function normalizeSchemaTypes(schema?: string | string[]): string[] {
  if (schema === undefined) return [];
  return Array.isArray(schema) ? schema : [schema];
}