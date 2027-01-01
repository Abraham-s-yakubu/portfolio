// "#netlab" -> the position of that project, or null for any other address.
export function indexOfHash(hash, items) {
  const i = items.findIndex((item) => `#${item.id}` === hash)
  return i === -1 ? null : i
}
