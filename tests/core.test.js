import { test } from 'node:test'
import assert from 'node:assert/strict'
import { subnet } from '../src/lib/net.js'
import { sha1Hex } from '../src/lib/hash.js'
import { verdict } from '../src/lib/permissions.js'
import { indexOfHash } from '../src/lib/route.js'

test('subnet maths for /24 and /26', () => {
  assert.deepEqual([subnet('192.168.10.77', 24).network, subnet('192.168.10.77', 24).hosts], ['192.168.10.0', 254])
  const s = subnet('192.168.10.77', 26)
  assert.deepEqual([s.mask, s.network, s.broadcast, s.hosts], ['255.255.255.192', '192.168.10.64', '192.168.10.127', 62])
})

test('subnet edges', () => {
  assert.equal(subnet('10.1.2.3', 31).hosts, 2)
  assert.equal(subnet('10.1.2.3', 0).mask, '0.0.0.0')
})

test('sha1 matches the known value', async () => {
  assert.equal(await sha1Hex('password'), '5BAA61E4C9B93F3F0682250B6CF8331B7EE68FD8')
})

test('permission verdicts', () => {
  assert.equal(verdict([]).tone, 'idle')
  assert.equal(verdict(['internet']).tone, 'good')
  assert.equal(verdict(['camera']).tone, 'warn')
  assert.equal(verdict(['camera', 'contacts']).tone, 'bad')
})

test('a project address picks that project', () => {
  const items = [{ id: 'breachcheck' }, { id: 'netlab' }]
  assert.equal(indexOfHash('#netlab', items), 1)
  assert.equal(indexOfHash('#about', items), null)
  assert.equal(indexOfHash('', items), null)
})
