export function resourceIndex(resources: readonly { id: string }[], id: string | null | undefined) {
  return id == null ? -1 : resources.findIndex((resource) => String(resource.id) === String(id));
}

export function wrapSlideIndex(index: number, length: number) {
  return length > 0 ? ((index % length) + length) % length : -1;
}

export function normalizeResourceId(id: unknown): string | null {
  return typeof id === "string" || typeof id === "number" ? String(id) : null;
}

export function orderResourcesById<T extends { id: string | number }>(resources: T[], ids: (string | number)[]): T[] {
  const byId = new Map(resources.map((resource) => [String(resource.id), resource]));
  return ids.flatMap((id) => {
    const resource = byId.get(String(id));
    return resource ? [resource] : [];
  });
}
