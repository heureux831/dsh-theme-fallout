/**
 * Client half of the dsh-theme-fallout plugin.
 *
 * A zero-build Cordis client plugin for the DeepSeek Harness web GUI. On mount
 * it does three reversible things through the host's client services:
 *
 *  1. Registers the `fallout` theme in the theme registry (skipped when the
 *     host already ships the built-in Fallout theme) so `theme/change`
 *     snapshots carry its alias tokens and the presenter paints them as
 *     inline body variables under `body[data-ds-theme="fallout"]`.
 *  2. Inserts the Pip-Boy chrome sheet and the Fallout shiki palette through
 *     the `styles` builtin.
 *  3. Optionally switches the theme preference to `fallout` so the GUI becomes
 *     a Pip-Boy terminal immediately (config `activateOnMount`, default true).
 *
 * Every contribution is owned by the plugin fiber: stopping or updating the
 * plugin unregisters the theme, removes the sheets, and restores the previous
 * theme preference, leaving the host exactly as it was before mount.
 */

import { FALLOUT_TOKENS } from './tokens.js'
import { FALLOUT_CSS } from './styles/fallout.js'
import { SHIKI_CSS } from './styles/shiki.js'

export const name = 'dsh-theme-fallout'

/**
 * Hard dependency: the theme registry, provided by the host's
 * @deepseek-ai/dsh-client-ui-theme package (the web GUI ships it in every
 * profile). `styles` is a client Builtin, so it needs no injection.
 */
export const inject = ['theme']

/** Plugin config, validated by the Cordis loader. */
export const Config = {
  /**
   * Apply the Fallout theme immediately on mount. Set false to only register
   * the theme and its chrome sheets and let the user pick it from the
   * Appearance row (hosts that ship the Fallout cube).
   */
  activateOnMount: { type: 'boolean', default: true },
}

/**
 * Mount the Fallout theme.
 * @param ctx - client cordis context.
 */
export function apply(ctx) {
  ctx.effect(() => {
    const disposers = []
    const alreadyRegistered = ctx.theme.getTheme().themes.some(theme => theme.id === 'fallout')
    if (!alreadyRegistered) {
      disposers.push(ctx.theme.register({ id: 'fallout', colorScheme: 'dark', tokens: FALLOUT_TOKENS }))
    }
    disposers.push(styles.insert(FALLOUT_CSS))
    disposers.push(styles.insert(SHIKI_CSS))
    const activate = ctx.config?.activateOnMount !== false
    const previousPreference = ctx.theme.getTheme().preference
    if (activate) {
      ctx.theme.setTheme('fallout')
    }
    return () => {
      for (const dispose of disposers) dispose()
      // Restore the pre-mount preference only when the theme is still active;
      // a manual switch away while the plugin is mounted is left alone.
      if (activate && ctx.theme.getTheme().preference === 'fallout') {
        ctx.theme.setTheme(previousPreference)
      }
    }
  }, 'dsh-theme-fallout: theme registration, sheets, and activation')
}
