export const toDotted = (n) => [24, 16, 8, 0].map((shift) => (n >>> shift) & 255).join('.')

export const fromDotted = (ip) => ip.split('.').reduce((n, part) => ((n << 8) | Number(part)) >>> 0, 0)

export function subnet(ip, prefix) {
  const address = fromDotted(ip)
  const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0
  const network = (address & mask) >>> 0
  const broadcast = (network | ~mask) >>> 0
  const size = 2 ** (32 - prefix)
  return {
    bits: address.toString(2).padStart(32, '0'),
    mask: toDotted(mask),
    network: toDotted(network),
    broadcast: toDotted(broadcast),
    // /31 links use both addresses; /32 is a single host.
    hosts: prefix >= 31 ? size : size - 2,
  }
}
