// I is the generic type of the items, K is the generic type of the key
export function groupBy<I, K>(
  items: Iterable<I>,
  keyOf: (item: I) => K,
): Map<K, I[]> {
  const groups = new Map<K, I[]>();
  for (const item of items) {
    const key = keyOf(item);
    const group = groups.get(key);
    if (group) group.push(item);
    else groups.set(key, [item]);
  }
  return groups;
}
