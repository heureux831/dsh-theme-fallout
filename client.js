/**
 * dsh-theme-fallout — Fallout (Pip-Boy) CRT theme for the DeepSeek Harness web GUI.
 *
 * Self-contained Cordis client bundle, extracted from the built-in Fallout
 * theme of @deepseek-ai/dsh-client-ui-theme. Written in the loader's client
 * bundle contract — a factory handed to `window.__ModuleLoader__.load` — with
 * the token palette and both CSS sheets inlined, so no build step and no
 * relative imports are needed: the loader serves /plugins/<id>/client.js as a
 * single module that registers itself on load.
 *
 * On activation (apply) the plugin:
 *  1. Registers the `fallout` theme in the host theme registry (skipped when
 *     the host already ships the built-in Fallout theme, e.g. an older DSH).
 *  2. Injects the Pip-Boy chrome sheet and the Fallout shiki palette.
 *  3. Switches the theme preference to `fallout`.
 *
 * Every contribution is fiber-owned: stopping or updating the plugin
 * unregisters the theme, removes the sheets, and restores the previous
 * theme preference.
 */
window.__ModuleLoader__.load({
  id: 'dsh-theme-fallout',
  factory: (require) => {
    var module = { exports: {} }
    var exports = module.exports
    Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })

    const PHOSPHOR_GREEN = '#5dff6e'
    const PHOSPHOR_TEXT = '#8dffab'
    const FALLOUT_AMBER = '#ffb84d'
    const FALLOUT_RED = '#ff6b5e'

    /** Alias-token overrides applied as inline variables on body for the Fallout theme. */
    const FALLOUT_TOKENS = Object.freeze({
      '--dsw-alias-bg-base': '#04120a',
      '--dsw-alias-bg-layer-1': '#07190d',
      '--dsw-alias-bg-layer-2': '#0a2113',
      '--dsw-alias-bg-layer-3': '#0d2918',
      '--dsw-alias-bg-mask-1': 'rgba(0, 0, 0, 0.5)',
      '--dsw-alias-bg-mask-2': 'rgba(0, 0, 0, 0.2)',
      '--dsw-alias-bg-mask-3': 'rgba(0, 0, 0, 0.48)',
      '--dsw-alias-bg-mask-drop': 'rgba(2, 10, 5, 0.7)',
      '--dsw-alias-bg-mask-photo': 'rgba(0, 0, 0, 0.88)',
      '--dsw-alias-bg-module-platform': '#0a2113',
      '--dsw-alias-bg-multi-select': '#07190d',
      '--dsw-alias-bg-overlay': '#12351f',
      '--dsw-alias-bg-skeleton': 'rgba(141, 255, 171, 0.08)',
      '--dsw-alias-border-inverted': 'rgba(141, 255, 171, 0.06)',
      '--dsw-alias-border-inverted2': 'rgba(141, 255, 171, 0.08)',
      '--dsw-alias-border-l1': 'rgba(87, 201, 124, 0.14)',
      '--dsw-alias-border-l2': 'rgba(87, 201, 124, 0.22)',
      '--dsw-alias-border-l2-darkmode-thin': 'rgba(87, 201, 124, 0.14)',
      '--dsw-alias-border-l3': 'rgba(87, 201, 124, 0.3)',
      '--dsw-alias-border-l4': 'rgba(87, 201, 124, 0.38)',
      '--dsw-alias-brand-primary': PHOSPHOR_TEXT,
      '--dsw-alias-brand-primary-invert': '#04120a',
      '--dsw-alias-brand-primary-new-colorprimary-new-color': PHOSPHOR_GREEN,
      '--dsw-alias-brand-text': PHOSPHOR_TEXT,
      '--dsw-alias-button-contrast-fill': '#04120a',
      '--dsw-alias-button-elevated-fill': '#12351f',
      '--dsw-alias-button-floating-fill': '#0a2113',
      '--dsw-alias-button-floating-hover': '#0d2918',
      '--dsw-alias-button-ghost-active-border': '#3a9b5c',
      '--dsw-alias-button-ghost-active-fill': '#12351f',
      '--dsw-alias-button-ghost-active-hover': '#0d2918',
      '--dsw-alias-button-info-fill': PHOSPHOR_GREEN,
      '--dsw-alias-button-info-hover': '#57c97c',
      '--dsw-alias-button-primary-dimmed': '#12351f',
      '--dsw-alias-button-primary-fill': PHOSPHOR_GREEN,
      '--dsw-alias-button-primary-hover': '#7dffa3',
      '--dsw-alias-button-tool-bar-fill': 'rgba(37, 107, 63, 0.5)',
      '--dsw-alias-button-tool-bar-fill-invisible': 'rgba(4, 18, 10, 0.36)',
      '--dsw-alias-button-tool-bar-hover': 'rgba(37, 107, 63, 0.6)',
      '--dsw-alias-interactive-bg-active': 'rgba(141, 255, 171, 0.14)',
      '--dsw-alias-interactive-bg-hover': 'rgba(141, 255, 171, 0.08)',
      '--dsw-alias-interactive-bg-hover-accent': 'rgba(141, 255, 171, 0.22)',
      '--dsw-alias-interactive-bg-hover-danger': 'rgba(255, 107, 94, 0.15)',
      '--dsw-alias-interactive-bg-hover-solid': '#0d2918',
      '--dsw-alias-label-caption': '#3a9b5c',
      '--dsw-alias-label-dimmed': '#256b3f',
      '--dsw-alias-label-primary': PHOSPHOR_TEXT,
      '--dsw-alias-label-primary-bluish': PHOSPHOR_TEXT,
      '--dsw-alias-label-primary-dimmed': '#57c97c',
      '--dsw-alias-label-primary-foreground': '#04120a',
      '--dsw-alias-label-primary-inverted': '#04120a',
      '--dsw-alias-label-secondary': '#57c97c',
      '--dsw-alias-label-tertiary': '#3a9b5c',
      '--dsw-alias-markdown-citation': '#0d2918',
      '--dsw-alias-markdown-code-block': '#06150c',
      '--dsw-alias-markdown-code-block-banner': '#07190d',
      '--dsw-alias-markdown-code-segment-selected': '#0d2918',
      '--dsw-alias-markdown-code-segment-unselected': '#06150c',
      '--dsw-alias-markdown-inline-code': '#0d2918',
      '--dsw-alias-markdown-placeholder': '#12351f',
      '--dsw-alias-markdown-tag': '#0d2918',
      '--dsw-alias-scrollbar-bg-l1': '#12351f',
      '--dsw-alias-scrollbar-bg-l2': '#1a4a2c',
      '--dsw-alias-scrollbar-hover-l1': '#1a4a2c',
      '--dsw-alias-scrollbar-hover-l2': '#256b3f',
      '--dsw-alias-state-business-primary': PHOSPHOR_GREEN,
      '--dsw-alias-state-business-tertiary': '#0d2918',
      '--dsw-alias-state-error-primary': FALLOUT_RED,
      '--dsw-alias-state-error-secondary': FALLOUT_RED,
      '--dsw-alias-state-success-primary': PHOSPHOR_GREEN,
      '--dsw-alias-state-success-secondary': '#57c97c',
      '--dsw-alias-state-success-tertiary': '#0d2918',
      '--dsw-alias-state-warn-label': FALLOUT_AMBER,
      '--dsw-alias-state-warn-primary': FALLOUT_AMBER,
      '--dsw-alias-state-warn-secondary': FALLOUT_AMBER,
      '--dsw-alias-state-warn-tertiary': '#1f1806',
      '--dsw-alias-toast-bg': '#12351f',
      '--dsw-alias-tooltip-bg': '#0d2918',
      '--dsw-specific-bubble': '#07190d',
      '--dsw-specific-bubble-highlight': '#0d2918',
      '--dsw-specific-input-major': '#07190d',
      '--dsw-specific-login-input': '#0a2113',
      '--dsw-specific-menu': '#0d2918',
      '--dsw-specific-selector': '#0a2113',
      '--dsw-specific-sidebar-fill': '#06150c',
      '--dsw-specific-sidebar-nav-item-active': '#12351f',
      '--dsw-specific-sidebar-nav-item-active-accent': '#0d2918',
      '--dsw-specific-sidebar-nav-item-hover': '#0a2113',
      '--dsw-specific-tip': '#12351f',
    })

    /** Pip-Boy CRT chrome sheet, extracted from the built-in theme's styles/fallout.css. */
    const FALLOUT_CSS = `
body[data-ds-theme='fallout'] {
  --dsw-font-family: 'SF Mono', 'JetBrains Mono', 'Fira Code', Consolas,
    'Liberation Mono', Menlo, Courier, 'PingFang SC', 'Microsoft YaHei', monospace;
  --ds-font-family-code: 'SF Mono', 'JetBrains Mono', 'Fira Code', Consolas,
    'Liberation Mono', Menlo, Courier, 'PingFang SC', 'Microsoft YaHei', monospace;
}

/* Terminal chrome: every corner squared. The theme id scopes the rule, so the
   neutral palettes keep the design system's radii. */
body[data-ds-theme='fallout'] * {
  border-radius: 0 !important;
}

/* Phosphor glow on the focused element and interactive labels. */
body[data-ds-theme='fallout'] :focus-visible {
  box-shadow: 0 0 0 2px rgba(93, 255, 110, 0.55), 0 0 14px rgba(93, 255, 110, 0.3);
}

body[data-ds-theme='fallout'] button {
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

body[data-ds-theme='fallout'] a,
body[data-ds-theme='fallout'] [class*='markdown'] a {
  text-shadow: 0 0 5px rgba(93, 255, 110, 0.3);
}

body[data-ds-theme='fallout'] ::selection {
  background: rgba(93, 255, 110, 0.28);
  color: #eafff0;
}

/* CRT overlays: a vignette with a faint radiation watermark behind the
   scanline sheet. Both are pointer-transparent and never intercept input. */
body[data-ds-theme='fallout']::before {
  content: '';
  position: fixed;
  inset: 0;
  z-index: 2147483646;
  pointer-events: none;
  background:
    url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHZpZXdCb3g9JzAgMCAxNiAxNicgb3BhY2l0eT0nMC4wOCc+PGNpcmNsZSBjeD0nOCcgY3k9JzgnIHI9JzEuOScgZmlsbD0nIzVkZmY2ZScvPjxwYXRoIGQ9J005LjQwOCAxMC42NDlMMTEuMjM5IDE0LjA5Mkw0Ljc2MSAxNC4wOTJMNi41OTIgMTAuNjQ5WicgZmlsbD0nIzVkZmY2ZScvPjxwYXRoIGQ9J001LjAwMiA3Ljg5NUwxLjEwNCA3Ljc1OUw0LjM0NCAyLjE0OUw2LjQxIDUuNDU2WicgZmlsbD0nIzVkZmY2ZScvPjxwYXRoIGQ9J009LjU5IDUuNDU2TDExLjY1NiAyLjE0OUwxNC44OTYgNy43NTlMMTAuOTk4IDcuODk1WicgZmlsbD0nIzVkZmY2ZScvPjwvc3ZnPg==")
      no-repeat right 32px bottom 32px / 180px,
    radial-gradient(ellipse at center, transparent 58%, rgba(0, 0, 0, 0.38) 100%);
}

/* CRT scanline overlay: pointer-transparent so it never intercepts input, and
   opaque enough to read as a screen without washing out the interface. */
body[data-ds-theme='fallout']::after {
  content: '';
  position: fixed;
  inset: 0;
  z-index: 2147483647;
  pointer-events: none;
  background: repeating-linear-gradient(
    0deg,
    rgba(0, 0, 0, 0) 0 2px,
    rgba(0, 0, 0, 0.22) 2px 3px
  );
  opacity: 0.45;
}

/* Screen bezel: the whole frame reads as a pip-boy panel. Drawn as inset
   shadows, not borders — these containers are box-sizing: content-box at
   100% height, so a real border would inflate the layout past the viewport
   and clip bottom-pinned chrome (the sidebar's settings seat). */
body[data-ds-theme='fallout'] [class*='frame'] {
  box-shadow:
    inset 0 0 28px rgba(93, 255, 110, 0.06),
    inset 0 0 0 1px rgba(93, 255, 110, 0.28),
    inset 0 0 0 3px rgba(93, 255, 110, 0.28);
}

/* Sidebar as a pip-boy pane: double-line bezel plus a terminal title bar. The
   column becomes a flex stack so the title bar takes its own row and the
   sidebar root fills the remainder — the bottom-pinned settings seat then
   stays inside the viewport at every height (the default composition lets the
   height:100% root overflow short viewports). */
body[data-ds-theme='fallout'] [class*='sidebarCol'] {
  display: flex;
  flex-direction: column;
  box-shadow:
    inset 0 0 0 1px rgba(93, 255, 110, 0.24),
    inset 0 0 0 3px rgba(93, 255, 110, 0.24);
}

body[data-ds-theme='fallout'] [class*='sidebarCol'] [class*='root'] {
  flex: 1 1 0;
  min-height: 0;
  height: auto;
}

/* Collapsed rail: the title bar gives way to the icon rail (56px wide), so no
   clipped text sliver survives the shrink. */
body[data-ds-theme='fallout'] [class*='sidebarCol']:has([class*='collapsed'])::before {
  display: none;
}

body[data-ds-theme='fallout'] [class*='sidebarCol']::before {
  content: 'PIP-BOY 3000 :: DSH TERMINAL ▮';
  display: block;
  flex: none;
  padding: 9px 14px;
  border-bottom: 1px solid rgba(93, 255, 110, 0.35);
  background: rgba(93, 255, 110, 0.08);
  color: var(--dsw-alias-label-primary);
  font-family: var(--ds-font-family-code);
  font-size: 12px;
  letter-spacing: 0.16em;
  white-space: nowrap;
  overflow: hidden;
}

/* Details pane gets the same double-line bezel. */
body[data-ds-theme='fallout'] [class*='detailsCol'] {
  box-shadow:
    inset 0 0 0 1px rgba(93, 255, 110, 0.24),
    inset 0 0 0 3px rgba(93, 255, 110, 0.24);
}

/* Composer as a terminal window: the seat draws a double-line bezel and a
   header bar above the input card. The header is aligned to the card's own
   box — same side clearance, same max width, centered the same way — so the
   prompt text sits directly above the input and tracks its left edge at every
   column width. No block cursor after the prompt: Chromium's caret-shape is
   unreliable inside a wrapping textarea, and a synthetic block would need
   ch-unit math against the exact glyph width. The caret stays a plain
   phosphor caret. */
body[data-ds-theme='fallout'] [class*='composerSeat'] {
  background: var(--dsw-alias-bg-layer-1);
  box-shadow:
    inset 0 0 0 1px rgba(93, 255, 110, 0.42),
    inset 0 0 0 3px rgba(93, 255, 110, 0.42);
}

body[data-ds-theme='fallout'] [class*='composerSeat']::before {
  content: '> DSH://COMPOSER — READY';
  display: block;
  flex: none;
  align-self: center;
  box-sizing: border-box;
  width: calc(100% - 2 * var(--dsh-composer-side-clearance));
  max-width: var(--dsh-composer-card-max-width);
  margin: 8px 0 6px;
  padding: 6px 12px;
  border-bottom: 1px solid rgba(93, 255, 110, 0.3);
  background: rgba(93, 255, 110, 0.07);
  color: var(--dsw-alias-label-secondary);
  font-family: var(--ds-font-family-code);
  font-size: 11px;
  letter-spacing: 0.08em;
  white-space: nowrap;
  overflow: hidden;
}

/* Phosphor text caret: standard shape, always at the true caret position. */
body[data-ds-theme='fallout'] textarea,
body[data-ds-theme='fallout'] [contenteditable='true'] {
  caret-color: var(--dsw-alias-state-success-primary);
}

/* The composer stats line below the input card shows its full text: the base
   row elides with an ellipsis and a hover tooltip, but a terminal footer
   wraps instead, so the cache-hit and token groups stay readable at any
   width. */
body[data-ds-theme='fallout'] [data-slot='conversation.composer.dock'] [class*='root'] {
  white-space: normal;
  overflow: visible;
  text-overflow: clip;
}

/* Dialog: strong double-line terminal frame with phosphor glow. */
body[data-ds-theme='fallout'] [role='dialog'] {
  border: 2px double rgba(93, 255, 110, 0.5);
  box-shadow: 0 0 26px rgba(93, 255, 110, 0.14), var(--dsw-shadow-lv3);
}

/* A faint, occasional phosphor flicker; motion-safe users keep the static scan. */
@media (prefers-reduced-motion: no-preference) {
  body[data-ds-theme='fallout']::after {
    animation: dsh-fallout-flicker 4.2s infinite;
  }
}

@keyframes dsh-fallout-flicker {
  0%, 91%, 94%, 100% { opacity: 0.45; }
  92% { opacity: 0.38; }
  93% { opacity: 0.45; }
  96% { opacity: 0.41; }
}
`

    /** Fallout syntax-highlight palette, extracted from the built-in theme's styles/shiki.css. */
    const SHIKI_CSS = `
body[data-ds-theme='fallout'] {
  --shiki-token-constant: #6fe3a1;
  --shiki-token-string: #a3ffbe;
  --shiki-token-comment: #3a9b5c;
  --shiki-token-keyword: #ffb84d;
  --shiki-token-parameter: #ff9c5e;
  --shiki-token-function: #7dffa3;
  --shiki-token-string-expression: #8fffb0;
  --shiki-token-punctuation: #57c97c;
  --shiki-token-link: #5dff6e;
}
`

    exports.name = 'dsh-theme-fallout'

    /**
     * Hard dependency: the theme registry, provided by the host's
     * @deepseek-ai/dsh-client-ui-theme package (every web profile ships it).
     */
    exports.inject = ['theme']

    /**
     * Insert a plugin-owned stylesheet. Prefers the `styles` builtin when the
     * environment provides it; otherwise falls back to a plain <style> element
     * tagged with the plugin name — the client module system recognizes and
     * inventories data-plugin-tagged styles.
     * @param css - stylesheet text.
     * @returns disposer removing exactly this sheet.
     */
    function injectStyle(css) {
      if (typeof styles !== 'undefined' && typeof styles.insert === 'function') {
        return styles.insert(css)
      }
      const style = document.createElement('style')
      style.setAttribute('data-plugin', exports.name)
      style.textContent = css
      document.head.append(style)
      return () => { style.remove() }
    }

    /**
     * Mount the Fallout theme.
     * @param ctx - client cordis context.
     */
    exports.apply = function apply(ctx) {
      ctx.effect(() => {
        const disposers = []
        const alreadyRegistered = ctx.theme.getTheme().themes.some(theme => theme.id === 'fallout')
        if (!alreadyRegistered) {
          disposers.push(ctx.theme.register({ id: 'fallout', colorScheme: 'dark', tokens: FALLOUT_TOKENS }))
        }
        disposers.push(injectStyle(FALLOUT_CSS))
        disposers.push(injectStyle(SHIKI_CSS))
        const previousPreference = ctx.theme.getTheme().preference
        ctx.theme.setTheme('fallout')
        return () => {
          for (const dispose of disposers) dispose()
          // Restore the pre-mount preference only when the theme is still active;
          // a manual switch away while the plugin is mounted is left alone.
          if (ctx.theme.getTheme().preference === 'fallout') {
            ctx.theme.setTheme(previousPreference)
          }
        }
      }, 'dsh-theme-fallout: theme registration, sheets, and activation')
    }

    return module.exports
  },
})
