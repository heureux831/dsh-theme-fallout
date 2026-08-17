# dsh-theme-fallout

[中文](README.zh.md)

Fallout **Pip-Boy** CRT theme for the [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) web GUI, shipped as a standalone, zero-build [Cordis](https://cordisjs.com) client plugin.

Extracted from the built-in Fallout theme of `@deepseek-ai/dsh-client-ui-theme` (the `feat(ui-theme): add built-in Fallout Pip-Boy theme` change), so any DSH web deployment can get the theme without upgrading — just mount this plugin.

![theme](https://img.shields.io/badge/theme-fallout-%235dff6e)

## What it does

On mount the plugin:

1. **Registers the `fallout` theme** in the host theme registry (skipped when the host already ships the built-in Fallout theme). The host presenter then paints the alias-token palette as inline body variables and sets `body[data-ds-theme="fallout"]`.
2. **Inserts the Pip-Boy chrome sheet**: monospace typography, square corners, double-line phosphor bezels, a `PIP-BOY 3000 :: DSH TERMINAL` sidebar title bar, a composer window header, phosphor caret, CRT scanlines, vignette and radiation watermark, plus a green shiki syntax palette.
3. **Switches the theme preference to Fallout** by default (`activateOnMount: true`), so the GUI becomes a Pip-Boy terminal immediately.

Every contribution is fiber-owned: stopping or updating the plugin unregisters the theme, removes the sheets, and restores the previous theme preference.

## Install

The plugin is a plain-ESM Cordis client package with a `dsh.client` manifest. Install it where the profile resolves bare rows (the profile's `node_modules`, or `$DSH_HOME/profiles/node_modules` fallback):

```sh
npm i dsh-theme-fallout@github:heureux831/dsh-theme-fallout
```

or clone and link:

```sh
git clone https://github.com/heureux831/dsh-theme-fallout.git
cd dsh-theme-fallout
npm link          # then `npm link dsh-theme-fallout` from the profile directory
```

## Mount

Apply the patch overlay on top of the web profile:

```sh
dsh web --patch ./cordis.yml
```

or add the row to your profile's `cordis.patch.yml`:

```yaml
- insert:
    - id: theme-fallout
      name: dsh-theme-fallout
      config:
        activateOnMount: true
```

### Config

| Key | Type | Default | Meaning |
| --- | --- | --- | --- |
| `activateOnMount` | boolean | `true` | Apply Fallout immediately on mount. `false` only registers the theme + sheets; pick Fallout from the Appearance row instead (hosts that ship the cube). |

## Uninstall

Remove the row (or drop the `--patch`), stop the plugin, and the host returns to its previous theme.

## Files

```
client.js        plugin body (apply / inject / Config)
tokens.js        --dsw-alias-* / --dsw-specific-* token overrides
styles/fallout.js  Pip-Boy CRT chrome sheet (CSS string)
styles/shiki.js    Fallout syntax-highlight palette (CSS string)
cordis.yml       sample patch overlay for dsh web
```

## License

[MIT](LICENSE). Theme code derives from the [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) repository, © 2026 DeepSeek.
