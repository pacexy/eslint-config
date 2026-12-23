import antfu from '@antfu/eslint-config'
import { isPackageExists } from 'local-pkg'
import { react } from './configs/react.js'
import { tailwindcss } from './configs/tailwindcss.js'
import { javascript } from './overrides/javascript.js'
import { perfectionist } from './overrides/perfectionist.js'
import { sort } from './overrides/sort.js'
import { stylistic } from './overrides/stylistic.js'
import { toml } from './overrides/toml.js'
import { typescript } from './overrides/typescript.js'

/**
 * @import {Options, Config} from './types.js'
 * @param  {Options} [options]
 * @param  {Config[]} userConfigs
 */
export function defineConfig(options = {}, ...userConfigs) {
  const {
    jsonc: enableJsonc = true,
    nextjs: enableNextjs = isPackageExists('next'),
    perfectionist: enablePerfectionist = true,
    react: enableReact = isPackageExists('react'),
    stylistic: enableStylistic = true,
    tailwindcss: enableTailwind = isPackageExists('tailwindcss'),
    toml: enableToml = true,
    typescript: enableTypescript = isPackageExists('typescript') || isPackageExists('@typescript/native-preview'),
  } = options

  /** @type {Options} */
  const defaultOptions = {
    jsx: { a11y: enableReact },
    nextjs: enableNextjs,
    react: enableReact,
    tailwindcss: enableTailwind,
    typescript: enableTypescript,
  }

  /** @type {Config[]} */
  const configs = []

  if (enableReact) {
    configs.push(react())
  }

  if (enableTailwind) {
    configs.push(tailwindcss({ stylistic: options.stylistic }))
  }

  return antfu(
    {
      ...defaultOptions,
      ...options,
    },
    ...configs,
    ...userConfigs,
  ).overrides({
    // Overriding a config that does not exist throws, so skip the disabled ones.
    ...javascript(),
    ...enableJsonc && sort(),
    ...enableStylistic && stylistic(),
    // `toml/indent` is only set when stylistic rules are enabled.
    ...enableToml && enableStylistic && toml(),
    ...enableTypescript && typescript(),
    ...enablePerfectionist && perfectionist(),
  })
}
