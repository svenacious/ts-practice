// Do not make this open-ended. Use these exact prompts (create src/narrowing-drills.ts):

// typeof narrowing
// Union: string | number
// Function: return a formatted string; treat numbers and strings differently.
// Truthiness narrowing + null/undefined
// Union: string | null | undefined
// Function: return length, but return 0 for null/undefined.
// in operator narrowing
// Union: { id: string } | { error: string }
// Function: return id or throw a readable error.
// Discriminated union with switch
// Union: { kind: 'text', value: string } | { kind: 'image', url: string }
// Function: return a summary string.
// instanceof narrowing (Date)
// Union: string | Date
// Function: normalize into ISO string.
// Exhaustiveness check (the “never trick”)
// Same discriminated union as #4
// Add a default branch that assigns to never to force compile-time completeness.


function handle(x: string | number) {
    if(typeof x === "string") {
        return x.toUpperCase();
    }
    return x;
}

console.log(handle("steffan"));