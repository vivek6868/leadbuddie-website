import { registerHooks } from 'node:module'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = fileURLToPath(new URL('../../', import.meta.url))

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith('@/')) {
      return resolveAbsolute(path.join(root, specifier.slice(2)), context, nextResolve)
    }
    if (specifier.startsWith('.') && !/\.[cm]?[jt]sx?$/.test(specifier)) {
      return resolveWithTs(specifier, context, nextResolve)
    }
    return nextResolve(specifier, context)
  },
})

function resolveWithTs(specifier, context, nextResolve) {
  try {
    return nextResolve(`${specifier}.ts`, context)
  } catch {
    return nextResolve(specifier, context)
  }
}

function resolveAbsolute(absPath, context, nextResolve) {
  const url = pathToFileURL(absPath).href
  try {
    return nextResolve(`${url}.ts`, context)
  } catch {
    return nextResolve(url, context)
  }
}
