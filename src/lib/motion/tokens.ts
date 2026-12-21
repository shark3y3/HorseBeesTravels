export function readMotionNumber(name: string) {
  const value = Number.parseFloat(
    window.getComputedStyle(document.documentElement).getPropertyValue(name),
  );
  if (!Number.isFinite(value)) {
    throw new Error(`Missing numeric motion token: ${name}`);
  }
  return value;
}

export function readMotionValue(name: string) {
  const value = window.getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  if (!value) {
    throw new Error(`Missing motion token: ${name}`);
  }
  return value;
}
