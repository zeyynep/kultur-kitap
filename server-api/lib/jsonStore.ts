import { copyFileSync, existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { config } from '../config'

/**
 * Basit dosya tabanlı JSON deposu.
 * İlk çalıştırmada data/seed içeriği data/runtime klasörüne kopyalanır; yönetim paneli değişiklikleri runtime dosyalarına yazılır.
 */
const cache = new Map<string, unknown>()

function runtimePath(file: string): string {
  return resolve(config.runtimeDir, file)
}

export function ensureRuntime(file: string, transform?: (seed: unknown) => unknown): void {
  mkdirSync(config.runtimeDir, { recursive: true })
  const target = runtimePath(file)
  if (existsSync(target)) return
  const seedFile = resolve(config.seedDir, file)
  if (!existsSync(seedFile)) {
    writeFileSync(target, '[]\n')
    return
  }
  if (transform) {
    const data = transform(JSON.parse(readFileSync(seedFile, 'utf8')))
    writeFileSync(target, `${JSON.stringify(data, null, 2)}\n`)
  } else {
    copyFileSync(seedFile, target)
  }
}

export function readJson<T>(file: string, fallback: T): T {
  if (cache.has(file)) return cache.get(file) as T
  const p = runtimePath(file)
  if (!existsSync(p)) {
    ensureRuntime(file)
  }
  let value: T = fallback
  try {
    value = JSON.parse(readFileSync(p, 'utf8')) as T
  } catch {
    value = fallback
  }
  cache.set(file, value)
  return value
}

export function writeJson<T>(file: string, value: T): void {
  mkdirSync(config.runtimeDir, { recursive: true })
  const p = runtimePath(file)
  const tmp = `${p}.tmp`
  writeFileSync(tmp, `${JSON.stringify(value, null, 2)}\n`)
  renameSync(tmp, p)
  cache.set(file, value)
}

/** Testler için önbelleği temizler */
export function clearJsonCache(): void {
  cache.clear()
}
