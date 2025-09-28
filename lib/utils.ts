export type ClassDictionary = Record<string, boolean | null | undefined>;
export type ClassValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | ClassValue[]
  | ClassDictionary;

function appendClass(value: ClassValue, classes: string[]): void {
  if (!value && value !== 0) {
    return;
  }

  if (typeof value === "string" || typeof value === "number") {
    classes.push(String(value));
    return;
  }

  if (Array.isArray(value)) {
    for (const entry of value) {
      appendClass(entry, classes);
    }
    return;
  }

  for (const [key, enabled] of Object.entries(value)) {
    if (enabled) {
      classes.push(key);
    }
  }
}

export function cn(...inputs: ClassValue[]): string {
  const classes: string[] = [];
  for (const input of inputs) {
    appendClass(input, classes);
  }
  return classes.join(" ");
}
