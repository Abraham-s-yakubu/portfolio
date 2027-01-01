export const permissions = [
  { id: 'contacts', label: 'Contacts', level: 'banned' },
  { id: 'calls', label: 'Call logs', level: 'banned' },
  { id: 'media', label: 'Photos and media', level: 'banned' },
  { id: 'sms', label: 'Read SMS', level: 'banned' },
  { id: 'camera', label: 'Camera', level: 'context' },
  { id: 'location', label: 'Precise location', level: 'context' },
  { id: 'internet', label: 'Internet', level: 'normal' },
  { id: 'push', label: 'Notifications', level: 'normal' },
]

export function verdict(selected) {
  const chosen = permissions.filter((p) => selected.includes(p.id))
  if (chosen.length === 0) return { tone: 'idle', title: 'Tap what the app asks for', text: 'The verdict updates as you go.' }
  const banned = chosen.filter((p) => p.level === 'banned')
  if (banned.length) {
    return {
      tone: 'bad',
      title: 'Red flag. Don’t install it.',
      text: `A lender is not allowed to ask for: ${banned.map((p) => p.label.toLowerCase()).join(', ')}.`,
    }
  }
  if (chosen.some((p) => p.level === 'context')) {
    return { tone: 'warn', title: 'Ask why first', text: 'There can be a reason, like an ID photo. Allow it only if the reason makes sense.' }
  }
  return { tone: 'good', title: 'Nothing alarming', text: 'Still check the lender against the register before you borrow.' }
}
