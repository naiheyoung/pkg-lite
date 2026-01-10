import fs from 'fs-extra'

export async function copy(base: string = 'public', dest: string = 'dist') {
  if (!(await fs.exists(base))) return
  await fs.copy(base, dest)
}

await copy()
