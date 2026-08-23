import path from 'node:path'
import { defineConfig } from 'prisma/config'

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    seed: 'tsx prisma/seed.ts',
  },
  datasource: {
    url: `file:${path.resolve('prisma', 'dev.db').replace(/\\/g, '/')}`,
  },
})
