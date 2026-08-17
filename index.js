/**
 * Node half of dsh-theme-fallout.
 *
 * The host Loader mounts this half (exports["."]); the browser loads the
 * client half (exports["./client"]), discovered through the package.json
 * `dsh.client` manifest. The theme itself is pure browser work — nothing is
 * needed on the Host side — but the row must activate, so apply is empty.
 * Keep this file free of `inject`: the `theme` service exists only in the
 * browser, and a host-side inject would leave the row pending forever.
 */

export const name = 'dsh-theme-fallout'

/** Empty host apply: the theme registers and paints in the browser client half. */
export function apply() {}
