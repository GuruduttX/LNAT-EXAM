import type { Doc, UpdateResult } from "./types";

/* How an update is reported back: which sent fields the site holds now, and which it stored differently. */

/** JSON with sorted keys, so two equal objects compare equal whatever their key order. */
function stableJson(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(stableJson).join(",")}]`;
  if (value && typeof value === "object") {
    const entries = Object.entries(value as Doc)
      .filter(([, v]) => v !== undefined)
      .sort(([a], [b]) => a.localeCompare(b));
    return `{${entries.map(([k, v]) => `${JSON.stringify(k)}:${stableJson(v)}`).join(",")}}`;
  }
  return JSON.stringify(value) ?? "null";
}

/** Keeps list results and diffs small. */
export function clip(value: unknown, max = 160): unknown {
  if (typeof value === "string") return value.length > max ? `${value.slice(0, max)}…` : value;
  if (value && typeof value === "object") {
    const json = JSON.stringify(value);
    return json.length > max ? `(${Array.isArray(value) ? `list of ${value.length}` : "object"}, use get_item to see it)` : value;
  }
  return value;
}

const isObject = (v: unknown): v is Doc => typeof v === "object" && v !== null && !Array.isArray(v);

/**
 * Whether the stored value holds what was sent. Objects only need the sent
 * sub-fields to match (the site keeps or fills in the ones left out); lists
 * must match item by item.
 */
function holds(stored: unknown, sent: unknown): boolean {
  if (isObject(sent) && isObject(stored)) return Object.entries(sent).every(([k, v]) => v === undefined || holds(stored[k], v));
  if (Array.isArray(sent) && Array.isArray(stored)) return sent.length === stored.length && sent.every((v, i) => holds(stored[i], v));
  return stableJson(stored) === stableJson(sent);
}

/** `nullResets`: a field sent as null goes back to its default, so any stored value counts as saved. */
export function compareSaved(id: string, title: string, sent: Doc, after: Doc, nullResets = false): UpdateResult {
  const result: UpdateResult = { id, title, saved: [], differs: [] };
  for (const [field, value] of Object.entries(sent)) {
    if ((nullResets && value === null) || holds(after[field], value)) result.saved.push(field);
    else result.differs.push({ field, savedValue: clip(after[field], 400) ?? null });
  }
  return result;
}
