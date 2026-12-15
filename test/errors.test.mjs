import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const app = readFileSync(new URL('../viewer/app.js', import.meta.url), 'utf8')

// A drive made a moment ago on another device is not found for a minute or
// so. It read as if nobody would share it again.
test('a drive not found yet says to try again shortly, beside Try again', () => {
  const entry = app.match(/'no-peers': \{[^\n]*\}/)?.[0]
  assert.ok(entry)
  assert.match(entry, /text: msg\('Still looking for this drive\. New drives can take a minute to show up, so try again shortly\.'\)/)
  assert.doesNotMatch(entry, /title:/)

  const showError = app.slice(app.indexOf('function showError'), app.indexOf('function showEmpty'))
  assert.match(showError, /if \(code !== 'private'\) actions\.push\(button\(\{ label: t\('Try again'\), icon: 'refresh', variant: 'primary', onClick: \(\) => go\(route, \{ fresh: true \}\) \}\)\)/)
})
