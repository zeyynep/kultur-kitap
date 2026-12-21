import { defineConfig } from 'vitest/config'
import { resolve } from 'node:path'
import { tmpdir } from 'node:os'

export default defineConfig({
  resolve: { alias: { '~': resolve(__dirname) } },
  test: {
    include: ['tests/unit/**/*.test.ts', 'tests/api/**/*.test.ts'],
    environment: 'node',
    // API testleri geçici bir veri klasörüyle çalışır; gerçek runtime verisine dokunulmaz
    env: {
      API_DATA_DIR: resolve(tmpdir(), `kk-test-${process.pid}`),
      API_AUTH_SECRET: 'test-secret',
      DEMO_ADMIN_EMAIL: 'admin@test.local',
      DEMO_ADMIN_PASSWORD: 'Admin.12345'
    },
    fileParallelism: false
  }
})
