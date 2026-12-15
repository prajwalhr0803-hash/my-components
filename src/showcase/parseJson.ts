/**
 * Shared JSON config parsing for the theming demos.
 *
 * Both the brand.json demo and the comp.json demo edit raw JSON in a
 * textarea. This helper parses once and returns a typed result.
 * Callers validate fields after parsing. Parse errors never throw
 * past this helper, so the UI can show the message inline.
 */

/** Parse result. Ok carries the value. Error carries the message. */
export type ParseJsonResult<T> =
  | { ok: true; value: T }
  | { ok: false; error: string }

/** Parse JSON text into T. Returns the parser message on failure. */
export function parseJsonConfig<T>(text: string): ParseJsonResult<T> {
  try {
    return { ok: true, value: JSON.parse(text) as T }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown parse error."
    return { ok: false, error: message }
  }
}
