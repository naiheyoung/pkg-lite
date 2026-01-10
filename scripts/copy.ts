import fs from 'fs-extra'

export async function copy(base: string = 'public', dest: string = 'dist') {
  await fs.copy(base, dest)
}

await copy()
