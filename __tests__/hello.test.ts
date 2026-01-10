import { it, expect } from 'vitest'
import { hello } from '../src/index'

it('hello', () => {
  expect(hello('pkg-lite')).toMatchInlineSnapshot(`Promise {}`)
})
