export function formatGmd(value) {
  if (typeof value !== "number") return "GMD 0";
  return `GMD ${value.toLocaleString("en-GM")}`;
}
