# dsh-client-sidebar-overlay

[中文](README.md) | English

Sidebar polish for DSH: **the collapsed rail stops consuming layout width** and is
replaced by a whale button; in narrow viewports DSH's own drawer still owns
open/close, and this plugin only decorates and mirrors it.

## Behaviour

**Wide viewport (viewport ≥ 768)**

- Collapsed: the frame's first grid track is pinned to `0px !important`, the rail
  column is hidden, and a whale button is inserted into the session header between
  `More actions` and `Open right sidebar`;
- Click: prefers the product's own `button[data-sidebar-opener]`, falling back to
  `ctx.layout.toggleSidebar()`;
- Expanded: **only our override is removed** (`removeProperty`); the track goes
  back to whatever the product renders.

**Narrow viewport (DSH's native drawer, `frame[data-sidebar-drawer]`)**

- `[data-shell-leading]` is hidden and `--dsh-frame-leading-clearance` is zeroed,
  so the collapsed drawer takes no width;
- Open/close, animation, mask and inert stay entirely with DSH.

**Left/right mirror**

- One button in the official `sidebar.footer.action` slot flips the frame's
  `data-sflip-side="left|right"`;
- Right mode docks the drawer column to the right, mirrors the border and the slide
  direction through structural selectors;
- The choice is stored in `localStorage['dsh.sflip.side']`.

**Read-only diagnostics**: `window.__sflip.dump()` returns
`{ side, drawer, collapsed, pinned, frameCols, leading, col }` — in-memory only,
no requests, no files.

## Not in scope

- No drawer reimplementation: `data-sidebar-collapsed`, mask and inert untouched;
- No legacy overlay engine: no absolute-position takeover, no injected footer rows,
  no popup clamping, no select shim, no session-log download row (its selector no
  longer exists in 0.2.2);
- No credentials, no network.

## Compatibility

- DSH ≥ 0.2.2 (`data-sidebar-drawer` / `data-sidebar-opener` markers).
- Verified on 0.2.2-rc.5: wide collapse/expand, narrow drawer, left/right mirror,
  and side memory across reloads.

## Install

```sh
dsh plugin --profile web add github:quei4r/dsh-client-sidebar-overlay
```

Reload the page once after installing (browser module); no host restart needed.

## Layout

```
client.js          browser half: frame detection, track pin, whale button, mirror CSS, footer button
index.js           host half: empty (no routes)
cordis.patch.yml   bundle patch
```

## License

MIT
