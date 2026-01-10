import { defineConfig } from 'tsdown'

export default defineConfig([
  {
    entry: ['src/index.ts'],
    dts: true,
    format: ['esm', 'cjs']
  },
  {
    entry: 'src/cli.ts',
    dts: false,
    format: 'cjs'
  }
])
