// Do not make this open-ended. Use these exact prompts (create src/narrowing-drills.ts):

// typeof narrowing
// Union: string | number
// Function: return a formatted string; treat numbers and strings differently.

export function handle(x: string | number) {
    if(typeof x === "string") {
        return x.toUpperCase();
    }
    return x;
}

// Truthiness narrowing + null/undefined
// Union: string | null | undefined
// Function: return length, but return 0 for null/undefined.

export function safeLength(value: string | null | undefined): number {
  if (!value) {
    return 0;
  }

  return value.length;
}
// in operator narrowing
// Union: { id: string } | { error: string }
// Function: return id or throw a readable error.

type ApiResult =
  | { id: string }
  | { error: string };

export function getId(result: ApiResult): string {
  if ("id" in result) {
    return result.id;
  }

  throw new Error(`API Error: ${result.error}`);
}

// Discriminated union with switch
// Union: { kind: 'text', value: string } | { kind: 'image', url: string }
// Function: return a summary string.
type Content = { kind: 'text', value: string } | { kind: 'image', url: string };

export function getSummary(content: Content): string {
    switch(content.kind) {
        case "text":
            return content.value;
        case "image":
            return content.url;
    }
}

// instanceof narrowing (Date)
// Union: string | Date
// Function: normalize into ISO string.

type Timestamp = string | Date;

export function normalizeTimestamp(timeStamp: Timestamp) : string {
    if(timeStamp instanceof Date) {
        return timeStamp.toISOString();
    }
    return new Date(timeStamp).toISOString();
}
// Exhaustiveness check (the “never trick”)
// Same discriminated union as #4
// Add a default branch that assigns to never to force compile-time completeness.

export function summarizeStrict(content: Content): string {
  switch (content.kind) {
    case "text":
      return `Text: ${content.value}`;

    case "image":
      return `Image: ${content.url}`;

    default: {
      const _exhaustive: never = content; // compile-time check
      throw new Error(`Unhandled content kind: ${(content as any).kind}`);
    }
  }
}

// console.log(handle("steffan"));

