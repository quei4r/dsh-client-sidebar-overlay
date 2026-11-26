// dsh-client-sidebar-overlay — minimal, product-first sidebar tweaks.
//
// The plugin no longer draws its own overlay. DSH owns both layouts:
//
//   wide   : frame is a grid, the sidebar is the first track; collapsed it
//            leaves a rail (the vertical icon strip) that still reserves that
//            track's width.
//   drawer : frame carries [data-sidebar-drawer]; the sidebar column is
//            absolutely positioned and slides with translate(-100%), and a
//            [data-shell-leading] seat holds the collapsed opener while
//            --dsh-frame-leading-clearance reserves its width.
//
// What this plugin does, in one sentence per mode:
//
//   drawer + collapsed  : float the leading seat into the top-right corner and
//                         zero the leading clearance, so the rail stops taking
//                         layout width. (Pure CSS on the product's own nodes.)
//   wide   + collapsed  : pin the first grid track to 0px with !important and
//                         hide the rail, then show one floating opener that
//                         calls the product's own layout.toggleSidebar().
//   expanded / wide      : stay completely inert.
//
// Everything else that the 0.2.x line used to do (grid takeover, absolute
// column, injected footer rows, popup clamping, select shims) is gone on
// purpose: the product now implements the drawer itself and two owners of the
// same geometry produced the double sidebar and the session-switch flash.

window.__ModuleLoader__.load({ id: 'dsh-client-sidebar-overlay', factory: (require) => {
  var module = { exports: {} }
  var exports = module.exports

  var FRAME_CLASS = 'cordis-floatrail'
  var SIDE_ATTR = 'data-sflip-side'
  var SIDE_KEY = 'dsh.sflip.side'
  var FLOAT_CLASS = 'cordis-sflip-open'
  /* Product whale mark; the collapsed-rail replacement keeps the brand. */
  var WHALE_PATH = 'M22.9168 1.43018C22.6713 1.31018 22.5658 1.53918 22.4223 1.65519C22.3733 1.69269 22.3318 1.74169 22.2903 1.78669C21.9317 2.1697 21.5127 2.42121 20.9657 2.39121C20.1657 2.34621 19.4827 2.59771 18.8787 3.20973C18.7502 2.45521 18.3236 2.0047 17.6746 1.71569C17.3351 1.56568 16.9916 1.41518 16.7536 1.08867C16.5876 0.856163 16.5421 0.597155 16.4591 0.341647C16.4061 0.187643 16.3536 0.0301382 16.1761 0.00363739C15.9836 -0.0263635 15.9081 0.135141 15.8326 0.270145C15.5306 0.822162 15.4136 1.43018 15.4251 2.0462C15.4516 3.43174 16.0366 4.53527 17.1991 5.3203C17.3311 5.4103 17.3651 5.5003 17.3236 5.63181C17.2441 5.90231 17.1501 6.16482 17.0671 6.43533C17.0141 6.60784 16.9351 6.64584 16.7501 6.57033C16.1121 6.30383 15.5611 5.90931 15.074 5.4328C14.2475 4.63328 13.5 3.75075 12.568 3.05973C12.349 2.89822 12.13 2.74822 11.9034 2.60522C10.9524 1.68169 12.028 0.923165 12.277 0.833162C12.5375 0.739159 12.3675 0.41615 11.5259 0.42015C10.6844 0.42365 9.91439 0.705658 8.93286 1.08117C8.78935 1.13767 8.63835 1.17867 8.48384 1.21267C7.59332 1.04367 6.66829 1.00617 5.70226 1.11517C3.88321 1.31768 2.43016 2.1777 1.36213 3.64575C0.0790928 5.4103 -0.222916 7.41536 0.146595 9.50642C0.535106 11.7105 1.66014 13.535 3.38869 14.9616C5.18125 16.4406 7.24581 17.1657 9.60138 17.0266C11.0319 16.9441 12.6245 16.7526 14.421 15.2321C14.874 15.4576 15.3496 15.5476 16.1381 15.6151C16.7456 15.6716 17.3306 15.5851 17.7836 15.4911C18.4931 15.3411 18.4441 14.6841 18.1876 14.5636C16.1081 13.595 16.5646 13.9891 16.1496 13.67C17.2061 12.42 18.8202 10.1979 19.3182 7.17235C19.3672 6.83834 19.4297 6.36783 19.4222 6.09732C19.4182 5.93231 19.4562 5.86831 19.6447 5.84931C20.1657 5.78931 20.6712 5.64681 21.1357 5.3913C22.4833 4.65528 23.0268 3.44624 23.1548 1.9972C23.1738 1.77569 23.1508 1.54668 22.9168 1.43018ZM11.1749 14.4736C9.15936 12.889 8.18184 12.3675 7.77832 12.39C7.40081 12.4125 7.46881 12.8445 7.55182 13.126C7.63882 13.404 7.75182 13.5955 7.91033 13.8396C8.01983 14.0011 8.09533 14.2411 7.80083 14.4216C7.15181 14.8231 6.02327 14.2866 5.97027 14.2601C4.65673 13.4865 3.5587 12.4655 2.78467 11.069C2.03715 9.72493 1.60314 8.28289 1.53164 6.74384C1.51264 6.37233 1.62214 6.24082 1.99215 6.17332C2.47916 6.08332 2.98118 6.06432 3.46769 6.13582C5.52476 6.43633 7.27581 7.35586 8.74385 8.8129C9.58188 9.64243 10.2159 10.634 10.8689 11.6025C11.5634 12.631 12.3105 13.611 13.262 14.4146C13.598 14.6961 13.866 14.9101 14.1225 15.0681C13.349 15.1546 12.058 15.1731 11.1749 14.4746Z'

  var CSS = [
    /* Drawer mode: the leading seat becomes a floating corner button and its
     * reserved width collapses to zero. The node itself is untouched. */
    '.cordis-floatrail { --dsh-frame-leading-clearance: 0px !important; }',
    '[data-sidebar-drawer] [data-shell-leading] { display: none !important; width: 0 !important; min-width: 0 !important; padding: 0 !important; margin: 0 !important; }',
    '[data-sidebar-drawer] { --dsh-frame-leading-clearance: 0px !important; }',
    /* Right mirror (drawer mode only): the element after the mask is the
     * sidebar column; inset/transform mirror the product's own rules. */
    '[data-sflip-side="right"][data-sidebar-drawer] > [data-sidebar-mask] + * { inset: 0 0 0 auto !important; border-right: none !important; border-left: 1px solid var(--dsw-alias-border-l1); }',
    '[data-sflip-side="right"][data-sidebar-drawer][data-sidebar-collapsed] > [data-sidebar-mask] + * { transform: translate(100%) !important; }',
    '[data-sflip-side="right"][data-sidebar-drawer]:not([data-sidebar-collapsed]) > [data-sidebar-mask] + * { transform: translate(0) !important; }',
    /* Wide mode: the opener lives inside the session header action row, next
     * to the product's own icons, instead of floating over them. */
    '.' + FLOAT_CLASS + ' { display: inline-flex; align-items: center; justify-content: center; width: 28px; height: 28px; padding: 0; margin: 0 2px; border: 0; border-radius: 8px; background: transparent; color: var(--dsw-alias-label-secondary, inherit); cursor: pointer; }',
    '.' + FLOAT_CLASS + ' svg { width: 20px; height: 14.7px; display: block; }',
    '.' + FLOAT_CLASS + ':hover { background: var(--dsw-alias-interactive-bg-hover, rgba(127,127,127,.18)); color: var(--dsw-alias-label-primary, inherit); }',
    /* Footer action row (drawer mode), additive and self-sizing. */
    '.cordis-sflip-row { display: flex; flex: none; width: 100%; min-width: 0; margin: 4px 0 0; }',
    '.cordis-sflip-sidebtn { display: flex; align-items: center; gap: 8px; width: 100%; height: 42px; margin: 0; padding: 0 8px; border: 0; border-radius: 12px; background: transparent; color: var(--dsw-alias-label-primary); font: inherit; font-size: 14px; line-height: 22px; cursor: pointer; overflow: hidden; text-align: left; }',
    '.cordis-sflip-sidebtn:hover { background: var(--dsw-alias-interactive-bg-hover, rgba(127,127,127,.18)); }',
    '.cordis-sflip-sidebtn[data-rail="true"] { justify-content: center; width: 36px; height: 36px; margin: 0 auto; padding: 0; border-radius: 50%; }',
    '.cordis-sflip-sidebtn svg { flex: none; }',
    '.cordis-sflip-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }',
  ].join('\n')

  var env = { doc: null, win: null }
  var side = { value: 'left' }

  /* ── grid helpers ───────────────────────────────────────────────────── */

  /** Split a grid-template-columns value on top-level spaces (paren-aware). */
  function splitTracks(value) {
    var out = []
    var depth = 0
    var cur = ''
    for (var i = 0; i < value.length; i += 1) {
      var ch = value[i]
      if (ch === '(') depth += 1
      else if (ch === ')') depth -= 1
      if (ch === ' ' && depth === 0) {
        if (cur) { out.push(cur); cur = '' }
        continue
      }
      cur += ch
    }
    if (cur) out.push(cur)
    return out
  }

  /** The frame carries the product's own layout attributes. */
  function findFrame(doc, win) {
    var frame = doc.querySelector('[data-sidebar-drawer], [data-sidebar-collapsed]')
    if (frame && frame.style && typeof frame.style.gridTemplateColumns === 'string') return frame
    var overlay = doc.querySelector('[data-shell-overlay]')
    var node = overlay && overlay.parentElement
    if (!node) return null
    var cs = win.getComputedStyle(node)
    if (cs.display === 'grid' && cs.gridTemplateColumns.indexOf(' ') >= 0) return node
    return null
  }

  /** In wide mode the sidebar column is the frame's first element child. */
  function columnOf(frame) {
    var col = frame.firstElementChild
    while (col && col.hasAttribute('data-sidebar-mask')) col = col.nextElementSibling
    return col || null
  }

  /* ── pinning the collapsed rail (wide mode only) ────────────────────── */

  var pinned = null

  function pinCollapsed(frame) {
    var col = columnOf(frame)
    var value = frame.style.gridTemplateColumns
    if (!col || !value) return
    var tracks = splitTracks(value)
    if (tracks.length < 2) return
    var pinnedNow = frame.style.getPropertyPriority('grid-template-columns') === 'important' && tracks[0] === '0px'
    if (pinned !== null && pinned.frame === frame && pinnedNow) return
    if (pinned === null || pinned.frame !== frame) {
      pinned = { frame: frame, col: col, original: value, visibility: col.style.visibility }
    } else {
      // React rewrote the template (clearing our priority): keep its latest
      // value as the restore point and pin again.
      pinned.col = col
      pinned.original = value
    }
    tracks[0] = '0px'
    // `!important` keeps the pin across React's plain inline rewrite; this
    // function re-asserts it whenever the priority or the first track is lost.
    frame.style.setProperty('grid-template-columns', tracks.join(' '), 'important')
    col.style.visibility = 'hidden'
  }

  function unpin() {
    if (!pinned) return
    var frame = pinned.frame
    var col = frame.isConnected ? (columnOf(frame) || pinned.col) : pinned.col
    try {
      if (frame.isConnected) {
        // Only drop our override. Writing the captured value back here raced
        // the product's own expand render and left the track at the collapsed
        // rail width — the sidebar "opened by a few pixels" and stayed there.
        frame.style.removeProperty('grid-template-columns')
      }
      if (col.isConnected) col.style.visibility = pinned.visibility
    } catch (error) { /* element already detached */ }
    pinned = null
  }

  /* ── header opener (wide mode, collapsed) ───────────────────────────── */

  var listeners = []

  function notify() {
    for (var i = 0; i < listeners.length; i += 1) {
      try { listeners[i]() } catch (error) { /* a stale component is fine */ }
    }
  }

  var opener = { btn: null }

  /** Insert the whale opener immediately BEFORE the product's own panel button
   *  (`button[data-sidebar-opener]`), which is the right half of the header
   *  action pair: … , [whale] , panel. DOM order is the only place the product
   *  offers between those two icons — neither is a slot. */
  function syncOpener() {
    var doc = env.doc
    if (!doc) return
    // The header row is: … more-actions [data-context-menu-trigger] , then the
    // right-sidebar toggle. Insert the whale between them; the left sidebar's
    // own opener lives in the leading seat and is hidden by our CSS.
    var anchor = doc.querySelector('[data-context-menu-trigger]')
    var frame = doc.querySelector('[data-sidebar-drawer], [data-sidebar-collapsed]')
    var collapsed = !!(frame && frame.hasAttribute('data-sidebar-collapsed'))
    var want = anchor !== null && collapsed
    if (!want) {
      if (opener.btn) opener.btn.style.display = 'none'
      return
    }
    if (!opener.btn) {
      var btn = doc.createElement('button')
      btn.type = 'button'
      btn.className = FLOAT_CLASS
      btn.setAttribute('aria-label', '打开侧边栏')
      btn.title = '打开侧边栏'
      btn.setAttribute('data-sflip-opener', '')
      btn.innerHTML = '<svg viewBox="0 0 23.16 17.04" fill="none" aria-hidden="true"><path d="' + WHALE_PATH + '" fill="currentColor"/></svg>'
      btn.addEventListener('click', function () {
        var productButton = doc.querySelector('button[data-sidebar-opener]')
        if (productButton) { productButton.click(); return }
        var layout = ctxRef && ctxRef.layout
        if (layout && typeof layout.toggleSidebar === 'function') layout.toggleSidebar()
        schedule()
      })
      opener.btn = btn
    }
    if (anchor.parentNode && anchor.nextSibling !== opener.btn) {
      anchor.parentNode.insertBefore(opener.btn, anchor.nextSibling)
    }
    opener.btn.style.display = 'inline-flex'
  }

  function removeOpener() {
    if (opener.btn && opener.btn.parentNode) opener.btn.parentNode.removeChild(opener.btn)
    opener.btn = null
  }

  /* ── state sync ─────────────────────────────────────────────────────── */

  var ctxRef = null
  var scheduled = 0

  function sync() {
    scheduled = 0
    var doc = env.doc
    if (!doc) return
    // The header opener is independent of the frame: it keys off the product's
    // own `button[data-sidebar-opener]` anchor.
    syncOpener()
    var frame = findFrame(doc, env.win)
    if (!frame) { unpin(); notify(); return }
    var drawer = frame.hasAttribute('data-sidebar-drawer')
    var collapsed = frame.hasAttribute('data-sidebar-collapsed')
    frame.classList.toggle(FRAME_CLASS, drawer)
    if (drawer) {
      // The product owns the drawer; only the floating-corner CSS applies.
      unpin()
      notify()
      return
    }
    if (collapsed) pinCollapsed(frame)
    else unpin()
    notify()
  }

  function schedule() {
    if (scheduled) return
    scheduled = env.win.requestAnimationFrame(sync)
  }

  /* ── side switch (footer action slot, drawer mode) ──────────────────── */

  function SideFlipButton() {
    var React = require('react')
    var h = React.createElement
    var pair = React.useState(0)
    var bump = pair[1]
    React.useEffect(function () {
      var off = function () { bump(function (n) { return n + 1 }) }
      window.addEventListener('storage', off)
      return function () { window.removeEventListener('storage', off) }
    }, [])
    var frame = env.doc && findFrame(env.doc, env.win)
    if (!frame || !frame.hasAttribute('data-sidebar-drawer')) return null
    var goingRight = side.value !== 'right'
    return h('div', { className: 'cordis-sflip-row' },
      h('button', {
        type: 'button',
        className: 'cordis-sflip-sidebtn',
        'aria-label': goingRight ? '侧栏移到右侧' : '侧栏移到左侧',
        title: goingRight ? '侧栏移到右侧' : '侧栏移到左侧',
        onClick: function () {
          side.value = goingRight ? 'right' : 'left'
          frame.setAttribute(SIDE_ATTR, side.value)
          try { env.win.localStorage.setItem(SIDE_KEY, side.value) } catch (error) { /* private mode */ }
          bump(function (n) { return n + 1 })
        },
      },
      h('span', { className: 'cordis-sflip-label' }, goingRight ? '侧栏移到右侧' : '侧栏移到左侧')))
  }

  /* ── dump ───────────────────────────────────────────────────────────── */

  function dump() {
    var frame = findFrame(env.doc, env.win)
    var col = frame ? columnOf(frame) : null
    var leading = env.doc && env.doc.querySelector('[data-shell-leading]')
    return {
      side: side.value,
      drawer: !!(frame && frame.hasAttribute('data-sidebar-drawer')),
      collapsed: !!(frame && frame.hasAttribute('data-sidebar-collapsed')),
      pinned: pinned !== null,
      frameCols: frame ? String(frame.style.gridTemplateColumns).slice(0, 80) : '',
      leading: leading ? { width: Math.round(leading.getBoundingClientRect().width), position: env.win.getComputedStyle(leading).position } : null,
      col: col ? { width: Math.round(col.getBoundingClientRect().width), visibility: col.style.visibility || '' } : null,
    }
  }

  /* ── lifecycle ──────────────────────────────────────────────────────── */

  /* TEMPORARY: one self-report so the header's real buttons can be matched
   * without the user opening devtools. Removed once the anchor is known. */
  /* TEMPORARY: report the drawer geometry the moment it opens, so a single
   * click explains "it expands only a little" without devtools. */


  function apply(ctx) {
    ctxRef = ctx
    var doc = document
    var win = doc.defaultView || window
    env.doc = doc
    env.win = win

    try {
      side.value = win.localStorage.getItem(SIDE_KEY) === 'right' ? 'right' : 'left'
    } catch (error) { /* private mode */ }

    ctx.effect(function () {
      var style = doc.createElement('style')
      style.setAttribute('data-dsh-plugin', 'dsh-client-sidebar-overlay')
      style.textContent = CSS
      ;(doc.head || doc.documentElement).appendChild(style)
      return function () { style.remove() }
    })

    ctx.effect(function () {
      var observer = new win.MutationObserver(schedule)
      observer.observe(doc.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['class', 'style', 'data-sidebar-collapsed', 'data-sidebar-drawer'],
      })
      win.addEventListener('resize', schedule)
      schedule()
      return function () {
        observer.disconnect()
        win.removeEventListener('resize', schedule)
        if (scheduled) win.cancelAnimationFrame(scheduled)
        scheduled = 0
        unpin()
        removeOpener()
        var frame = findFrame(doc, win)
        if (frame) {
          frame.classList.remove(FRAME_CLASS)
          frame.removeAttribute(SIDE_ATTR)
          delete win.__sflip
        }
      }
    })

    ctx.effect(function () {
      win.__sflip = { dump: dump }
      return function () {
        if (win.__sflip && win.__sflip.dump === dump) delete win.__sflip
      }
    })

    ctx.effect(function () {
      var slots = ctx.slots
      if (!slots || typeof slots.inject !== 'function') return function () {}
      try {
        return slots.inject('sidebar.footer.action', function () {
          try {
            return slots.register({
              name: 'sidebar.footer.action',
              id: 'sflip-side',
              order: 10,
              label: '切换侧栏左右位置',
            }, SideFlipButton)
          } catch (error) { return function () {} }
        })
      } catch (error) { return function () {} }
    })
  }

  exports.apply = apply
  exports.inject = ['slots', 'layout']
  return module.exports
} })
