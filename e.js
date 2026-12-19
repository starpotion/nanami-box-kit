<<<<<<< HEAD
/* Box edit mode (Rain's idea, 2026-11-20). Appended to a real box by the portrait-say plugin
   (<say bot=".." mood=".." edit="on">) so Rain can drag and resize its parts.
   Tap a part to select it, drag to move, drag the corner dot to resize, "Bigger part" selects what holds it.
   The layout line at the bottom is what Rain copies back. Nothing is saved: it only shows intent. */
(function () {
  var all = document.querySelectorAll('[data-editbox]'), root = all[all.length - 1]; if (!root) return
  var box = root.firstElementChild; while (box && /^(STYLE|SCRIPT)$/.test(box.tagName)) box = box.nextElementSibling
  if (!box) return
  var BOT = (root.getAttribute('data-editbox') || 'BOX').toUpperCase()
  var css = document.createElement('style')
  css.textContent = '.em-on *{user-select:none;-webkit-user-select:none}' +
    '.em-sel{outline:2px dashed #ff4fa3!important;outline-offset:2px;cursor:move}.em-hov{outline:1px dashed #ff4fa399;outline-offset:1px}' +
    '.em-bar{margin:0 0 10px;padding:6px 8px;border:1px dashed #ff4fa3;border-radius:8px;font:12px/1.4 ui-monospace,Consolas,monospace;color:var(--text-primary,#eee)}' +
    '.em-hd{display:flex;align-items:center;gap:8px;margin-bottom:6px;white-space:nowrap}.em-hd b{color:#ff4fa3;letter-spacing:.08em}.em-hd .em-n{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;opacity:.85}.em-hd .em-rn{max-width:40%;overflow:hidden;text-overflow:ellipsis;color:#4fc3ff;font-style:normal}' +
    '.em-gs{display:flex;flex-wrap:wrap;gap:6px}.em-gp{display:flex;flex-direction:column;gap:4px;padding:4px 6px 6px;border:1px solid #ff4fa333;border-radius:6px}.em-gp>em{font-style:normal;font-size:10px;letter-spacing:.1em;text-transform:uppercase;opacity:.55}.em-rw{display:flex;gap:3px;align-items:center}' +
    '.em-dp{display:grid;grid-template-columns:repeat(3,24px);gap:2px}.em-dp a:first-child{grid-column:2}.em-dp a:nth-child(2){grid-column:1}' +
    '.em-bar a{cursor:pointer;box-sizing:border-box;min-width:24px;height:24px;padding:0 7px;display:inline-flex;align-items:center;justify-content:center;gap:4px;border:1px solid #ff4fa3;border-radius:4px;color:#ff4fa3;text-decoration:none}.em-dp a{padding:0}.em-gr{min-width:46px}' +
    '.em-out{width:100%;box-sizing:border-box;margin-top:10px;min-height:44px;font:12px/1.4 ui-monospace,Consolas,monospace;background:transparent;color:var(--text-primary,#eee);border:1px dashed #ff4fa3;border-radius:6px;padding:6px}' +
    '.em-bar a.on{background:#ff4fa3;color:#111}.em-ref{outline:2px dashed #4fc3ff!important;outline-offset:2px}' +
    '.em-g{position:absolute;pointer-events:none;z-index:98}' +
    '.em-sl{overflow:hidden;max-height:0;opacity:0;transition:max-height .45s cubic-bezier(.2,.8,.2,1),opacity .3s}.em-sl.em-open{opacity:1}' +
    '.em-dot{display:inline-block;width:8px;height:8px;margin-right:6px;border-radius:50%;background:#ff4fa3;animation:emp 1.2s ease-in-out infinite}@keyframes emp{50%{opacity:.25;transform:scale(.7)}}' +
    '@media(prefers-reduced-motion:reduce){.em-sl{transition:none}.em-dot{animation:none}}' +
    '.em-pn{position:absolute;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;background:#4fc3ff;color:#111;font:700 11px/18px ui-monospace,monospace;text-align:center;z-index:99;pointer-events:none}.em-ni{width:100%;box-sizing:border-box;margin-top:6px;font:12px/1.4 ui-monospace,Consolas,monospace;background:transparent;color:var(--text-primary,#eee);border:1px solid #4fc3ff;border-radius:4px;padding:4px 6px}' +
    '.em-ap{display:none;margin:0 0 10px;padding:6px 8px;border:1px dashed #ff4fa3;border-radius:8px;font:12px/1.4 ui-monospace,Consolas,monospace;color:var(--text-primary,#eee)}.em-ap.on{display:block}.em-ap div{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:3px 0}.em-ap b{color:#ff4fa3;min-width:92px}.em-ap a{cursor:pointer;min-width:14px;text-align:center;padding:2px 7px;border:1px solid #ff4fa3;border-radius:4px;color:#ff4fa3;text-decoration:none}.em-ap span{min-width:44px;text-align:center}.em-ap i{font-style:normal;font-size:10px;letter-spacing:.1em;text-transform:uppercase;opacity:.55;margin-left:6px}.em-ap s{text-decoration:none;display:inline-flex;gap:6px;align-items:center;white-space:nowrap}.em-wd{min-width:80px}.em-ap a{box-sizing:border-box;height:24px;display:inline-flex;align-items:center;justify-content:center}' +
    '.em-h{position:absolute;width:14px;height:14px;border-radius:50%;background:#ff4fa3;border:2px solid #fff;cursor:nwse-resize;z-index:99;touch-action:none}'
  document.head.appendChild(css)
  root.classList.add('em-on')
  var bar = document.createElement('div'); bar.className = 'em-bar'
  bar.innerHTML = '<div class=em-hd><b><u class=em-dot></u>EDIT MODE</b><span class=em-n>tap a part</span><i class=em-rn></i><a class=em-rs title="Put every part back">&#8634; Reset</a><a class=em-x title="Close edit mode">&#10005; Close</a></div><div class=em-gs>' +
    '<div class=em-gp><em>Select</em><div class=em-rw><a class=em-up title="Select the group this part sits in">&#8613; Group</a><a class=em-dn title="Go back to the part you tapped">&#8615; Part</a></div></div>' +
    '<div class=em-gp><em>Nudge</em><div class=em-dp><a data-n="0,-1" title="Up 1px">&#9650;</a><a data-n="-1,0" title="Left 1px">&#9664;</a><a data-n="0,1" title="Down 1px">&#9660;</a><a data-n="1,0" title="Right 1px">&#9654;</a></div></div>' +
    '<div class=em-gp><em>Grid</em><div class=em-rw><a class=em-gr title="Show a grid; dragging snaps to it">off</a></div></div>' +
    '<div class=em-gp><em>Align</em><div class=em-rw><a class=em-rf title="Tap this, then tap the part to line up against">&#9678; Ref</a>' +
    '<a data-a="l" title="Left edges">&#8676;</a><a data-a="c" title="Centres, side to side">&#8596;</a><a data-a="r" title="Right edges">&#8677;</a><a data-a="t" title="Top edges">&#10514;</a><a data-a="m" title="Middles, up and down">&#8597;</a><a data-a="b" title="Bottom edges">&#10515;</a></div></div>' +
    '<div class=em-gp><em>Notes</em><div class=em-rw><a class=em-nt title="Tap this, then tap a spot on the box to pin a comment there">&#128204; Pin</a></div></div>' +
    '<div class=em-gp><em>Animate</em><div class=em-rw><a class=em-rp title="Play every animation the strip has, one after another">&#9654; Play</a><a class=em-an title="Change duration, delay, wipe direction and order">&#9998; Edit</a></div></div></div>'
  // Slide in (Rain, 2026-12-09): the panel grows open above the box (pushing it down), and Close slides it back up.
  var sl = document.createElement('div'); sl.className = 'em-sl'; sl.appendChild(bar); root.insertBefore(sl, root.firstChild)
  requestAnimationFrame(function () { requestAnimationFrame(function () {
    sl.classList.add('em-open'); sl.style.maxHeight = (sl.scrollHeight + 4) + 'px'
    setTimeout(function () { sl.style.maxHeight = 'none' }, 500)
  }) })
  // Play Animations (Rain, 2026-12-06): put the box back as it was posted, then play every strip animation in turn
  // (ctx climb, COMPACTED, COMPACTING, battery drain, EMPTY, RESETTING, model change, click spin), and end on the real state.
  var snapIn = box.innerHTML, snapSib = [], sb = box.nextElementSibling
  for (; sb; sb = sb.nextElementSibling) if (sb.tagName === 'SCRIPT') snapSib.push([sb, sb.textContent])
  function runScripts(host) { host.querySelectorAll('script').forEach(function (o) { var n = document.createElement('script'); n.textContent = o.textContent; o.replaceWith(n) }) }
  var out = document.createElement('textarea'); out.className = 'em-out'; out.readOnly = true
  out.value = BOT + ' LAYOUT: (nothing moved yet)'; root.appendChild(out)
  out.addEventListener('focus', function () { out.select() })
  var h = document.createElement('div'); h.className = 'em-h'; h.style.display = 'none'; document.body.appendChild(h)
  var trail = [], sel = null, moved = [], st = new WeakMap(), ref = null, refMode = false, GS = [0, 4, 8, 16], gi = 0
  var grid = document.createElement('div'); grid.className = 'em-g'; grid.style.display = 'none'; document.body.appendChild(grid)
  function drawGrid() {
    var g = GS[gi]; if (!g) { grid.style.display = 'none'; return }
    var r = box.getBoundingClientRect(), c = '#ff4fa3', M = g * 4
    grid.style.cssText += ';display:block;left:' + (r.left + window.scrollX) + 'px;top:' + (r.top + window.scrollY) + 'px;width:' + r.width + 'px;height:' + r.height + 'px'
    grid.style.backgroundImage = 'linear-gradient(90deg,' + c + '66 1px,transparent 1px),linear-gradient(' + c + '66 1px,transparent 1px),linear-gradient(90deg,' + c + '22 1px,transparent 1px),linear-gradient(' + c + '22 1px,transparent 1px)'
    grid.style.backgroundSize = M + 'px ' + M + 'px,' + M + 'px ' + M + 'px,' + g + 'px ' + g + 'px,' + g + 'px ' + g + 'px'
  }
  function zf(el) { var s = S(el); return (el.getBoundingClientRect().width / ((el.offsetWidth || 1) * s.k)) || 1 }
  function name(el) {
    if (el.dataset.part) return el.dataset.part
    if (el.tagName === 'IMG' || el.querySelector(':scope>img')) return 'Portrait'
    var t = (el.innerText || '').replace(/\s+/g, ' ').trim()
    if (el.tagName === 'svg' || el.closest('svg')) return 'Icon'
    if (!t) return 'Frame (' + Math.round(el.offsetWidth) + 'x' + Math.round(el.offsetHeight) + ')'
    return '"' + (t.length > 26 ? t.slice(0, 26) + '...' : t) + '"'
  }
  function S(el) { var s = st.get(el); if (!s) { s = { x: 0, y: 0, k: 1, t0: el.style.transform || '' }; st.set(el, s) } return s }
  function apply(el) { var s = S(el); el.style.transform = (s.t0 ? s.t0 + ' ' : '') + 'translate(' + s.x + 'px,' + s.y + 'px) scale(' + s.k + ')'; el.style.transformOrigin = 'top left'; el.style.animation = 'none'; el.style.opacity = '1'; el.style.position = el.style.position || 'relative'; el.style.zIndex = '5'; if (moved.indexOf(el) < 0) moved.push(el); write(); place() }
  function write() {
    var parts = moved.map(function (el) { var s = S(el); return name(el) + ' ' + (s.x >= 0 ? '+' : '') + s.x + ',' + (s.y >= 0 ? '+' : '') + s.y + (s.k !== 1 ? ' @' + Math.round(s.k * 100) + '%' : '') })
    out.value = BOT + ' LAYOUT: ' + (parts.length ? parts.join(' | ') : '(nothing moved yet)')
    if (notes.length) out.value += '\n' + BOT + ' NOTES: ' + notes.map(function (n, i) { return (i + 1) + ' @' + n.x + '%,' + n.y + '% on ' + n.on + (n.t ? ': ' + n.t : '') }).join(' | ')
    if (window.__psa && Object.keys(window.__psa).length) out.value += '\n' + BOT + ' ANIM: ' + JSON.stringify(window.__psa)
  }
  function place() {
    if (!sel) { h.style.display = 'none'; return }
    var r = sel.getBoundingClientRect()
    h.style.display = 'block'; h.style.left = (r.right + window.scrollX - 7) + 'px'; h.style.top = (r.bottom + window.scrollY - 7) + 'px'
  }
  function pick(el) {
    if (sel) sel.classList.remove('em-sel'); sel = el
    if (el) { el.classList.add('em-sel'); bar.querySelector('.em-n').textContent = name(el) }
    else bar.querySelector('.em-n').textContent = 'tap a part'
    place()
  }
  function inBox(el) { return el && el !== box.parentNode && box.contains(el) }
  // Pin comments (Rain, 2026-12-09): tap Pin, tap a spot on the box, type the comment. NOTES line gives x,y as % of the box, so no screenshots.
  var notes = [], noteMode = false, pins = [], ni = null
  function pinsDraw() {
    var r = box.getBoundingClientRect()
    pins.forEach(function (d, i) { d.style.left = (r.left + window.scrollX + notes[i].x / 100 * r.width) + 'px'; d.style.top = (r.top + window.scrollY + notes[i].y / 100 * r.height) + 'px' })
  }
  function pinAt(e, t) {
    var r = box.getBoundingClientRect(), n = { x: Math.round((e.clientX - r.left) / r.width * 100), y: Math.round((e.clientY - r.top) / r.height * 100), on: name(t), t: '' }
    var d = document.createElement('div'); d.className = 'em-pn'; d.textContent = notes.length + 1; document.body.appendChild(d)
    notes.push(n); pins.push(d); pinsDraw()
    if (ni) ni.blur()
    ni = document.createElement('input'); ni.className = 'em-ni'; ni.placeholder = 'Comment ' + notes.length + ' (Enter to save)'
    bar.appendChild(ni); ni.focus()
    var inp = ni, done = function () { if (!inp.parentNode) return; n.t = inp.value.trim(); inp.onblur = null; inp.remove(); if (ni === inp) ni = null; write() }
    inp.onkeydown = function (k) { if (k.key === 'Enter') done() }; inp.onblur = done
    write()
  }
  var drag = null
  var dead = 0
  box.addEventListener('pointerdown', function (e) {
    if (dead) return
    var t = e.target; if (t.closest('svg') && t.tagName !== 'svg') t = t.closest('svg')
    if (!inBox(t) && t !== box) return
    e.preventDefault(); e.stopPropagation()
    if (noteMode) { pinAt(e, t); return }
    if (refMode) { refMode = false; bar.querySelector('.em-rf').classList.remove('on'); if (ref) ref.classList.remove('em-ref'); ref = t; ref.classList.add('em-ref'); bar.querySelector('.em-rn').textContent = '◎ ' + name(t); return }
    if (t !== sel && !(sel && sel.contains(t))) { trail = []; pick(t) }
    var s = S(sel); drag = { m: 'move', x0: e.clientX, y0: e.clientY, sx: s.x, sy: s.y }
    box.setPointerCapture && box.setPointerCapture(e.pointerId)
  }, true)
  h.addEventListener('pointerdown', function (e) {
    if (!sel) return; e.preventDefault(); e.stopPropagation()
    var r = sel.getBoundingClientRect(), s = S(sel); drag = { m: 'size', x0: e.clientX, w: r.width / s.k, k0: s.k }
    h.setPointerCapture && h.setPointerCapture(e.pointerId)
  })
  function mv(e) {
    if (!drag || !sel) return; var s = S(sel)
    if (drag.m === 'move') { var g = GS[gi] || 1; s.x = Math.round((drag.sx + e.clientX - drag.x0) / g) * g; s.y = Math.round((drag.sy + e.clientY - drag.y0) / g) * g }
    else { s.k = Math.max(.3, Math.min(3, Math.round((drag.k0 + (e.clientX - drag.x0) / Math.max(20, drag.w)) * 20) / 20)) }
    apply(sel)
  }
  function up() { drag = null }
  box.addEventListener('pointermove', mv); h.addEventListener('pointermove', mv)
  box.addEventListener('pointerup', up); h.addEventListener('pointerup', up)
  box.addEventListener('click', function (e) { if (dead) return; e.preventDefault(); e.stopPropagation() }, true)
  box.addEventListener('mouseover', function (e) { if (!dead && inBox(e.target)) e.target.classList.add('em-hov') })
  box.addEventListener('mouseout', function (e) { e.target.classList && e.target.classList.remove('em-hov') })
  box.style.touchAction = 'none'
  // Close (Rain, 2026-12-07): put the parts back, take the edit tools away, and let the box open edit mode again
  bar.querySelector('.em-x').onclick = function () {
    bar.querySelector('.em-rs').click(); pick(null); dead = 1
    ;[out, h, grid].concat(pins).forEach(function (x) { if (x && x.parentNode) x.parentNode.removeChild(x) })
    box.querySelectorAll('.em-hov,.em-sel').forEach(function (x) { x.classList.remove('em-hov', 'em-sel') })
    sl.style.maxHeight = sl.scrollHeight + 'px'; void sl.offsetHeight; sl.classList.remove('em-open'); sl.style.maxHeight = '0px'
    setTimeout(function () { if (sl.parentNode) sl.parentNode.removeChild(sl); if (css.parentNode) css.parentNode.removeChild(css); root.classList.remove('em-on'); root.removeAttribute('data-editbox') }, 480)
  }
  bar.querySelector('.em-nt').onclick = function () { noteMode = !noteMode; this.classList.toggle('on', noteMode); bar.querySelector('.em-n').textContent = noteMode ? 'tap a spot to pin' : 'tap a part' }
  bar.querySelector('.em-dn').onclick = function () { var t = trail.pop(); if (t) pick(t) }
bar.querySelector('.em-up').onclick = function () { if (sel) trail.push(sel); if (sel && sel.parentElement && inBox(sel.parentElement)) pick(sel.parentElement); else if (sel && sel !== box) pick(box) }
  bar.querySelector('.em-rs').onclick = function () { notes = []; pins.forEach(function (d) { d.remove() }); pins = []; moved.forEach(function (el) { var s = S(el); el.style.transform = s.t0; s.x = s.y = 0; s.k = 1 }); moved = []; pick(null); write() }
  // Edit Animations (Rain, 2026-12-06): only what already moves. Speed, delay and wipe direction per meter, and the
  // order Play Animations uses. Changes live in window.__psa; the ANIM line in the output goes into the strip JSON as "anim".
  var ALL = { 'ctx climb': ['tcf', 'climb'], 'COMPACTED': ['tcf', 'compacted'], 'COMPACTING': ['tcf', 'compacting'], 'battery drain': ['hpf', 'drain'], 'EMPTY': ['hpf', 'empty'], 'RESETTING': ['hpf', 'reset'], 'model change': ['model'], 'spin': ['spin'] }
  function has(k) { var a = ALL[k]; if (a[0] === 'model' || a[0] === 'spin') return !!box.querySelector('[data-mm]'); var l = box.querySelectorAll('[data-' + a[0] + ']'), u = l[l.length - 1]; return !!(u && u.__a && u.__a[a[1]]) }
  function order() { var o = ((window.__psa || {}).order || Object.keys(ALL)).filter(function (k) { return ALL[k] }); Object.keys(ALL).forEach(function (k) { if (o.indexOf(k) < 0) o.push(k) }); return o.filter(has) }
  var ap = document.createElement('div'); ap.className = 'em-ap'; bar.parentNode.insertBefore(ap, bar.nextSibling)
  function A(part) { window.__psa = window.__psa || {}; return (window.__psa[part] = window.__psa[part] || {}) }
  function drawAp() {
    var P = window.__psa || {}, h = '', parts = [['ctx', 'tcf', 'ctx meter', 1, 700], ['battery', 'hpf', 'battery', 1, 700], ['model', 'mm', 'model pill', 0, 900]]
    parts.forEach(function (q) {
      if (!box.querySelector('[data-' + q[1] + ']')) return
      var o = P[q[0]] || {}, k = o.k || 1, dl = o.dl != null ? o.dl : q[4]
      h += '<div><b>' + q[2] + '</b><s><i>duration</i><a data-x="' + q[0] + ',k,-0.25">−</a><span>' + k.toFixed(2) + '×</span><a data-x="' + q[0] + ',k,0.25">+</a></s>' +
        '<s><i>delay</i><a data-x="' + q[0] + ',dl,-100">−</a><span>' + (dl / 1000).toFixed(1) + 's</span><a data-x="' + q[0] + ',dl,100">+</a></s>' +
        (q[3] ? '<s><i>wipe</i><a class=em-wd data-x="' + q[0] + ',dir">' + ({l:'← left',d:'↓ down',u:'↑ up'}[o.dir] || 'right →') + '</a></s>' : '') + '</div>'
    })
    h += '<div><b>order</b></div>'
    order().forEach(function (k, i, l) { h += '<div><span style="min-width:140px;text-align:left">' + (i + 1) + '. ' + k + '</span><a data-o="' + i + ',-1">↑</a><a data-o="' + i + ',1">↓</a></div>' })
    ap.innerHTML = h
    ap.querySelectorAll('[data-x]').forEach(function (a) { a.onclick = function () {
      var d = a.dataset.x.split(','), o = A(d[0])
      if (d[1] === 'dir') o.dir = {r:'l',l:'d',d:'u'}[o.dir || 'r'] || 'r'
      else if (d[1] === 'k') o.k = Math.min(3, Math.max(0.25, (o.k || 1) + +d[2]))
      else o.dl = Math.min(3000, Math.max(0, (o.dl != null ? o.dl : (d[0] === 'model' ? 900 : 700)) + +d[2]))
      drawAp(); write()
    } })
    ap.querySelectorAll('[data-o]').forEach(function (a) { a.onclick = function () {
      var d = a.dataset.o.split(',').map(Number), o = order(), j = d[0] + d[1]; if (j < 0 || j >= o.length) return
      var t = o[d[0]]; o[d[0]] = o[j]; o[j] = t; window.__psa = window.__psa || {}; window.__psa.order = o; drawAp(); write()
    } })
  }
  bar.querySelector('.em-an').onclick = function () { this.classList.toggle('on', ap.classList.toggle('on')); drawAp() }
  function restore(still, model) {
    moved.forEach(function (el) { var q = S(el); el.style.transform = q.t0; q.x = q.y = 0; q.k = 1 }); moved = []; pick(null); write()
    box.innerHTML = snapIn
    box.querySelectorAll('[data-rp]').forEach(function (el) { el.innerHTML = el.dataset.rp; el.setAttribute('style', el.dataset.rps || '') })
    if (still) box.querySelectorAll('[data-tcf],[data-hpf]').forEach(function (el) { el.dataset.na = 1 })
    var mm = box.querySelector('[data-mm]'), ee = box.querySelector('[data-et]')
    if (mm) { delete mm.dataset.mf; delete mm.dataset.mfr } if (ee) delete ee.dataset.ef
    if (model) model(mm, ee)
    runScripts(box)
    snapSib.forEach(function (x) { var n = document.createElement('script'); n.textContent = x[1]; x[0].replaceWith(n); x[0] = n })
  }
  var playing = 0, rpb = bar.querySelector('.em-rp')
  rpb.onclick = function () {
    if (playing) return; playing = 1; rpb.classList.add('on')
    var LV = ['low', 'medium', 'high', 'xhigh', 'max']
    var steps = order().map(function (k) { return ALL[k] }), i = 0
    function next() {
      if (i >= steps.length) { restore(1); playing = 0; rpb.classList.remove('on'); return }
      var st = steps[i++]
      if (st[0] === 'model') {
        restore(1, function (mm, ee) {
          if (mm) { var ns = (mm.dataset.ml || mm.dataset.mm || '').split('|'), c = ns.indexOf(mm.dataset.mm); if (ns.length > 1 && c >= 0) { var o = (c + 1) % ns.length; mm.dataset.mf = ns[o]; mm.dataset.mfr = o } }
          if (ee) { var k = LV.indexOf(ee.dataset.et); if (k >= 0) ee.dataset.ef = LV[k > 0 ? k - 1 : k + 1] }
        })
        return setTimeout(next, 3200)
      }
      restore(1)
      setTimeout(function () {
        if (st[0] === 'spin') { var sb = box.querySelector('.usb,.usb2'); if (sb && sb.__spin) { sb.__spin(); return setTimeout(next, 3200) } return next() }
        var all = box.querySelectorAll('[data-' + st[0] + ']'), u = all[all.length - 1]
        if (u && u.__a && u.__a[st[1]]) u.__a[st[1]](function () { setTimeout(next, 500) }); else next()
      }, 400)
    }
    next()
  }
  bar.querySelector('.em-gr').onclick = function () { gi = (gi + 1) % GS.length; this.textContent = GS[gi] ? GS[gi] + 'px' : 'off'; this.classList.toggle('on', !!GS[gi]); drawGrid() }
  bar.querySelectorAll('[data-n]').forEach(function (a) { a.onclick = function () { if (!sel) return; var d = a.dataset.n.split(','), s = S(sel); s.x += +d[0]; s.y += +d[1]; apply(sel) } })
  document.addEventListener('keydown', function (e) { var k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!k || !sel || /^(INPUT|TEXTAREA)$/.test((e.target || {}).tagName)) return; e.preventDefault(); var m = e.shiftKey ? 10 : 1, s = S(sel); s.x += k[0] * m; s.y += k[1] * m; apply(sel) })
  bar.querySelector('.em-rf').onclick = function () { refMode = !refMode; this.classList.toggle('on', refMode) }
  bar.querySelectorAll('[data-a]').forEach(function (a) { a.onclick = function () {
    if (!sel || !ref || sel === ref) { bar.querySelector('.em-rn').textContent = !sel ? 'tap a part first' : 'pick a Ref first'; return }
    var A = sel.getBoundingClientRect(), B = ref.getBoundingClientRect(), z = zf(sel), s = S(sel), w = a.dataset.a
    var dx = w === 'l' ? B.left - A.left : w === 'r' ? B.right - A.right : w === 'c' ? (B.left + B.width / 2) - (A.left + A.width / 2) : 0
    var dy = w === 't' ? B.top - A.top : w === 'b' ? B.bottom - A.bottom : w === 'm' ? (B.top + B.height / 2) - (A.top + A.height / 2) : 0
    s.x = Math.round((s.x + dx / z) * 2) / 2; s.y = Math.round((s.y + dy / z) * 2) / 2; apply(sel)
  } })
  window.addEventListener('resize', drawGrid); window.addEventListener('scroll', drawGrid, true)
  window.addEventListener('resize', place); window.addEventListener('scroll', place, true)
})()
=======
(function(){var Y=document.querySelectorAll("[data-editbox]"),u=Y[Y.length-1];if(!u)return;var s=u.firstElementChild;while(s&&/^(STYLE|SCRIPT)$/.test(s.tagName))s=s.nextElementSibling;if(!s)return;var q=(u.getAttribute("data-editbox")||"BOX").toUpperCase(),N=document.createElement("style");N.textContent=".em-on *{user-select:none;-webkit-user-select:none}.em-sel{outline:2px dashed #ff4fa3!important;outline-offset:2px;cursor:move}.em-hov{outline:1px dashed #ff4fa399;outline-offset:1px}.em-bar{margin:0 0 10px;padding:6px 8px;border:1px dashed #ff4fa3;border-radius:8px;font:12px/1.4 ui-monospace,Consolas,monospace;color:var(--text-primary,#eee)}.em-hd{display:flex;align-items:center;gap:8px;margin-bottom:6px;white-space:nowrap}.em-hd b{color:#ff4fa3;letter-spacing:.08em}.em-hd .em-n{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;opacity:.85}.em-hd .em-rn{max-width:40%;overflow:hidden;text-overflow:ellipsis;color:#4fc3ff;font-style:normal}.em-gs{display:flex;flex-wrap:wrap;gap:6px}.em-gp{display:flex;flex-direction:column;gap:4px;padding:4px 6px 6px;border:1px solid #ff4fa333;border-radius:6px}.em-gp>em{font-style:normal;font-size:10px;letter-spacing:.1em;text-transform:uppercase;opacity:.55}.em-rw{display:flex;gap:3px;align-items:center}.em-dp{display:grid;grid-template-columns:repeat(3,24px);gap:2px}.em-dp a:first-child{grid-column:2}.em-dp a:nth-child(2){grid-column:1}.em-bar a{cursor:pointer;box-sizing:border-box;min-width:24px;height:24px;padding:0 7px;display:inline-flex;align-items:center;justify-content:center;gap:4px;border:1px solid #ff4fa3;border-radius:4px;color:#ff4fa3;text-decoration:none}.em-dp a{padding:0}.em-gr{min-width:46px}.em-out{width:100%;box-sizing:border-box;margin-top:10px;min-height:44px;font:12px/1.4 ui-monospace,Consolas,monospace;background:transparent;color:var(--text-primary,#eee);border:1px dashed #ff4fa3;border-radius:6px;padding:6px}.em-bar a.on{background:#ff4fa3;color:#111}.em-ref{outline:2px dashed #4fc3ff!important;outline-offset:2px}.em-g{position:absolute;pointer-events:none;z-index:98}.em-ap{display:none;margin:0 0 10px;padding:6px 8px;border:1px dashed #ff4fa3;border-radius:8px;font:12px/1.4 ui-monospace,Consolas,monospace;color:var(--text-primary,#eee)}.em-ap.on{display:block}.em-ap div{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:3px 0}.em-ap b{color:#ff4fa3;min-width:92px}.em-ap a{cursor:pointer;min-width:14px;text-align:center;padding:2px 7px;border:1px solid #ff4fa3;border-radius:4px;color:#ff4fa3;text-decoration:none}.em-ap span{min-width:44px;text-align:center}.em-ap i{font-style:normal;font-size:10px;letter-spacing:.1em;text-transform:uppercase;opacity:.55;margin-left:6px}.em-ap s{text-decoration:none;display:inline-flex;gap:6px;align-items:center;white-space:nowrap}.em-wd{min-width:80px}.em-ap a{box-sizing:border-box;height:24px;display:inline-flex;align-items:center;justify-content:center}.em-h{position:absolute;width:14px;height:14px;border-radius:50%;background:#ff4fa3;border:2px solid #fff;cursor:nwse-resize;z-index:99;touch-action:none}",document.head.appendChild(N),u.classList.add("em-on");var d=document.createElement("div");d.className="em-bar",d.innerHTML='<div class=em-hd><b>EDIT MODE</b><span class=em-n>tap a part</span><i class=em-rn></i><a class=em-rs title="Put every part back">&#8634; Reset</a><a class=em-x title="Close edit mode">&#10005; Close</a></div><div class=em-gs><div class=em-gp><em>Select</em><div class=em-rw><a class=em-up title="Select the group this part sits in">&#8613; Group</a><a class=em-dn title="Go back to the part you tapped">&#8615; Part</a></div></div><div class=em-gp><em>Nudge</em><div class=em-dp><a data-n="0,-1" title="Up 1px">&#9650;</a><a data-n="-1,0" title="Left 1px">&#9664;</a><a data-n="0,1" title="Down 1px">&#9660;</a><a data-n="1,0" title="Right 1px">&#9654;</a></div></div><div class=em-gp><em>Grid</em><div class=em-rw><a class=em-gr title="Show a grid; dragging snaps to it">off</a></div></div><div class=em-gp><em>Align</em><div class=em-rw><a class=em-rf title="Tap this, then tap the part to line up against">&#9678; Ref</a><a data-a="l" title="Left edges">&#8676;</a><a data-a="c" title="Centres, side to side">&#8596;</a><a data-a="r" title="Right edges">&#8677;</a><a data-a="t" title="Top edges">&#10514;</a><a data-a="m" title="Middles, up and down">&#8597;</a><a data-a="b" title="Bottom edges">&#10515;</a></div></div><div class=em-gp><em>Animate</em><div class=em-rw><a class=em-rp title="Play every animation the strip has, one after another">&#9654; Play</a><a class=em-an title="Change duration, delay, wipe direction and order">&#9998; Edit</a></div></div></div>',u.insertBefore(d,u.firstChild);var K=s.innerHTML,j=[],E=s.nextElementSibling;for(;E;E=E.nextElementSibling)if(E.tagName==="SCRIPT")j.push([E,E.textContent]);function V(e){e.querySelectorAll("script").forEach(function(t){var a=document.createElement("script");a.textContent=t.textContent,t.replaceWith(a)})}var x=document.createElement("textarea");x.className="em-out",x.readOnly=!0,x.value=q+" LAYOUT: (nothing moved yet)",u.appendChild(x),x.addEventListener("focus",function(){x.select()});var p=document.createElement("div");p.className="em-h",p.style.display="none",document.body.appendChild(p);var P=[],o=null,h=[],H=new WeakMap,v=null,S=!1,k=[0,4,8,16],y=0,g=document.createElement("div");g.className="em-g",g.style.display="none",document.body.appendChild(g);function O(){var e=k[y];if(!e){g.style.display="none";return}var t=s.getBoundingClientRect(),a="#ff4fa3",r=e*4;g.style.cssText+=";display:block;left:"+(t.left+window.scrollX)+"px;top:"+(t.top+window.scrollY)+"px;width:"+t.width+"px;height:"+t.height+"px",g.style.backgroundImage="linear-gradient(90deg,"+a+"66 1px,transparent 1px),linear-gradient("+a+"66 1px,transparent 1px),linear-gradient(90deg,"+a+"22 1px,transparent 1px),linear-gradient("+a+"22 1px,transparent 1px)",g.style.backgroundSize=r+"px "+r+"px,"+r+"px "+r+"px,"+e+"px "+e+"px,"+e+"px "+e+"px"}function Q(e){var t=m(e);return e.getBoundingClientRect().width/((e.offsetWidth||1)*t.k)||1}function R(e){if(e.dataset.part)return e.dataset.part;if(e.tagName==="IMG"||e.querySelector(":scope>img"))return"Portrait";var t=(e.innerText||"").replace(/\s+/g," ").trim();if(e.tagName==="svg"||e.closest("svg"))return"Icon";if(!t)return"Frame ("+Math.round(e.offsetWidth)+"x"+Math.round(e.offsetHeight)+")";return'"'+(t.length>26?t.slice(0,26)+"...":t)+'"'}function m(e){var t=H.get(e);if(!t)t={x:0,y:0,k:1,t0:e.style.transform||""},H.set(e,t);return t}function _(e){var t=m(e);if(e.style.transform=(t.t0?t.t0+" ":"")+"translate("+t.x+"px,"+t.y+"px) scale("+t.k+")",e.style.transformOrigin="top left",e.style.animation="none",e.style.opacity="1",e.style.position=e.style.position||"relative",e.style.zIndex="5",h.indexOf(e)<0)h.push(e);L(),A()}function L(){var e=h.map(function(t){var a=m(t);return R(t)+" "+(a.x>=0?"+":"")+a.x+","+(a.y>=0?"+":"")+a.y+(a.k!==1?" @"+Math.round(a.k*100)+"%":"")});if(x.value=q+" LAYOUT: "+(e.length?e.join(" | "):"(nothing moved yet)"),window.__psa&&Object.keys(window.__psa).length)x.value+=`
`+q+" ANIM: "+JSON.stringify(window.__psa)}function A(){if(!o){p.style.display="none";return}var e=o.getBoundingClientRect();p.style.display="block",p.style.left=e.right+window.scrollX-7+"px",p.style.top=e.bottom+window.scrollY-7+"px"}function w(e){if(o)o.classList.remove("em-sel");if(o=e,e)e.classList.add("em-sel"),d.querySelector(".em-n").textContent=R(e);else d.querySelector(".em-n").textContent="tap a part";A()}function z(e){return e&&e!==s.parentNode&&s.contains(e)}var f=null,M=0;s.addEventListener("pointerdown",function(e){if(M)return;var t=e.target;if(t.closest("svg")&&t.tagName!=="svg")t=t.closest("svg");if(!z(t)&&t!==s)return;if(e.preventDefault(),e.stopPropagation(),S){if(S=!1,d.querySelector(".em-rf").classList.remove("on"),v)v.classList.remove("em-ref");v=t,v.classList.add("em-ref"),d.querySelector(".em-rn").textContent="◎ "+R(t);return}if(t!==o&&!(o&&o.contains(t)))P=[],w(t);var a=m(o);f={m:"move",x0:e.clientX,y0:e.clientY,sx:a.x,sy:a.y},s.setPointerCapture&&s.setPointerCapture(e.pointerId)},!0),p.addEventListener("pointerdown",function(e){if(!o)return;e.preventDefault(),e.stopPropagation();var t=o.getBoundingClientRect(),a=m(o);f={m:"size",x0:e.clientX,w:t.width/a.k,k0:a.k},p.setPointerCapture&&p.setPointerCapture(e.pointerId)});function U(e){if(!f||!o)return;var t=m(o);if(f.m==="move"){var a=k[y]||1;t.x=Math.round((f.sx+e.clientX-f.x0)/a)*a,t.y=Math.round((f.sy+e.clientY-f.y0)/a)*a}else t.k=Math.max(0.3,Math.min(3,Math.round((f.k0+(e.clientX-f.x0)/Math.max(20,f.w))*20)/20));_(o)}function W(){f=null}s.addEventListener("pointermove",U),p.addEventListener("pointermove",U),s.addEventListener("pointerup",W),p.addEventListener("pointerup",W),s.addEventListener("click",function(e){if(M)return;e.preventDefault(),e.stopPropagation()},!0),s.addEventListener("mouseover",function(e){if(!M&&z(e.target))e.target.classList.add("em-hov")}),s.addEventListener("mouseout",function(e){e.target.classList&&e.target.classList.remove("em-hov")}),s.style.touchAction="none",d.querySelector(".em-x").onclick=function(){d.querySelector(".em-rs").click(),w(null),M=1,[d,b,x,p,g,N].forEach(function(e){if(e&&e.parentNode)e.parentNode.removeChild(e)}),s.querySelectorAll(".em-hov,.em-sel").forEach(function(e){e.classList.remove("em-hov","em-sel")}),u.classList.remove("em-on"),u.removeAttribute("data-editbox")},d.querySelector(".em-dn").onclick=function(){var e=P.pop();if(e)w(e)},d.querySelector(".em-up").onclick=function(){if(o)P.push(o);if(o&&o.parentElement&&z(o.parentElement))w(o.parentElement);else if(o&&o!==s)w(s)},d.querySelector(".em-rs").onclick=function(){h.forEach(function(e){var t=m(e);e.style.transform=t.t0,t.x=t.y=0,t.k=1}),h=[],w(null),L()};var C={"ctx climb":["tcf","climb"],COMPACTED:["tcf","compacted"],COMPACTING:["tcf","compacting"],"battery drain":["hpf","drain"],EMPTY:["hpf","empty"],RESETTING:["hpf","reset"],"model change":["model"],spin:["spin"]};function Z(e){var t=C[e];if(t[0]==="model"||t[0]==="spin")return!!s.querySelector("[data-mm]");var a=s.querySelectorAll("[data-"+t[0]+"]"),r=a[a.length-1];return!!(r&&r.__a&&r.__a[t[1]])}function I(){var e=((window.__psa||{}).order||Object.keys(C)).filter(function(t){return C[t]});return Object.keys(C).forEach(function(t){if(e.indexOf(t)<0)e.push(t)}),e.filter(Z)}var b=document.createElement("div");b.className="em-ap",d.parentNode.insertBefore(b,d.nextSibling);function ee(e){return window.__psa=window.__psa||{},window.__psa[e]=window.__psa[e]||{}}function B(){var e=window.__psa||{},t="",a=[["ctx","tcf","ctx meter",1,700],["battery","hpf","battery",1,700],["model","mm","model pill",0,900]];a.forEach(function(r){if(!s.querySelector("[data-"+r[1]+"]"))return;var n=e[r[0]]||{},i=n.k||1,l=n.dl!=null?n.dl:r[4];t+="<div><b>"+r[2]+'</b><s><i>duration</i><a data-x="'+r[0]+',k,-0.25">−</a><span>'+i.toFixed(2)+'×</span><a data-x="'+r[0]+',k,0.25">+</a></s><s><i>delay</i><a data-x="'+r[0]+',dl,-100">−</a><span>'+(l/1000).toFixed(1)+'s</span><a data-x="'+r[0]+',dl,100">+</a></s>'+(r[3]?'<s><i>wipe</i><a class=em-wd data-x="'+r[0]+',dir">'+({l:"← left",d:"↓ down",u:"↑ up"}[n.dir]||"right →")+"</a></s>":"")+"</div>"}),t+="<div><b>order</b></div>",I().forEach(function(r,n,i){t+='<div><span style="min-width:140px;text-align:left">'+(n+1)+". "+r+'</span><a data-o="'+n+',-1">↑</a><a data-o="'+n+',1">↓</a></div>'}),b.innerHTML=t,b.querySelectorAll("[data-x]").forEach(function(r){r.onclick=function(){var n=r.dataset.x.split(","),i=ee(n[0]);if(n[1]==="dir")i.dir={r:"l",l:"d",d:"u"}[i.dir||"r"]||"r";else if(n[1]==="k")i.k=Math.min(3,Math.max(0.25,(i.k||1)+ +n[2]));else i.dl=Math.min(3000,Math.max(0,(i.dl!=null?i.dl:n[0]==="model"?900:700)+ +n[2]));B(),L()}}),b.querySelectorAll("[data-o]").forEach(function(r){r.onclick=function(){var n=r.dataset.o.split(",").map(Number),i=I(),l=n[0]+n[1];if(l<0||l>=i.length)return;var c=i[n[0]];i[n[0]]=i[l],i[l]=c,window.__psa=window.__psa||{},window.__psa.order=i,B(),L()}})}d.querySelector(".em-an").onclick=function(){this.classList.toggle("on",b.classList.toggle("on")),B()};function D(e,t){if(h.forEach(function(n){var i=m(n);n.style.transform=i.t0,i.x=i.y=0,i.k=1}),h=[],w(null),L(),s.innerHTML=K,s.querySelectorAll("[data-rp]").forEach(function(n){n.innerHTML=n.dataset.rp,n.setAttribute("style",n.dataset.rps||"")}),e)s.querySelectorAll("[data-tcf],[data-hpf]").forEach(function(n){n.dataset.na=1});var a=s.querySelector("[data-mm]"),r=s.querySelector("[data-et]");if(a)delete a.dataset.mf,delete a.dataset.mfr;if(r)delete r.dataset.ef;if(t)t(a,r);V(s),j.forEach(function(n){var i=document.createElement("script");i.textContent=n[1],n[0].replaceWith(i),n[0]=i})}var G=0,X=d.querySelector(".em-rp");X.onclick=function(){if(G)return;G=1,X.classList.add("on");var e=["low","medium","high","xhigh","max"],t=I().map(function(n){return C[n]}),a=0;function r(){if(a>=t.length){D(1),G=0,X.classList.remove("on");return}var n=t[a++];if(n[0]==="model")return D(1,function(i,l){if(i){var c=(i.dataset.ml||i.dataset.mm||"").split("|"),F=c.indexOf(i.dataset.mm);if(c.length>1&&F>=0){var J=(F+1)%c.length;i.dataset.mf=c[J],i.dataset.mfr=J}}if(l){var T=e.indexOf(l.dataset.et);if(T>=0)l.dataset.ef=e[T>0?T-1:T+1]}}),setTimeout(r,3200);D(1),setTimeout(function(){if(n[0]==="spin"){var i=s.querySelector(".usb,.usb2");if(i&&i.__spin)return i.__spin(),setTimeout(r,3200);return r()}var l=s.querySelectorAll("[data-"+n[0]+"]"),c=l[l.length-1];if(c&&c.__a&&c.__a[n[1]])c.__a[n[1]](function(){setTimeout(r,500)});else r()},400)}r()},d.querySelector(".em-gr").onclick=function(){y=(y+1)%k.length,this.textContent=k[y]?k[y]+"px":"off",this.classList.toggle("on",!!k[y]),O()},d.querySelectorAll("[data-n]").forEach(function(e){e.onclick=function(){if(!o)return;var t=e.dataset.n.split(","),a=m(o);a.x+=+t[0],a.y+=+t[1],_(o)}}),document.addEventListener("keydown",function(e){var t={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!t||!o||/^(INPUT|TEXTAREA)$/.test((e.target||{}).tagName))return;e.preventDefault();var a=e.shiftKey?10:1,r=m(o);r.x+=t[0]*a,r.y+=t[1]*a,_(o)}),d.querySelector(".em-rf").onclick=function(){S=!S,this.classList.toggle("on",S)},d.querySelectorAll("[data-a]").forEach(function(e){e.onclick=function(){if(!o||!v||o===v){d.querySelector(".em-rn").textContent=!o?"tap a part first":"pick a Ref first";return}var t=o.getBoundingClientRect(),a=v.getBoundingClientRect(),r=Q(o),n=m(o),i=e.dataset.a,l=i==="l"?a.left-t.left:i==="r"?a.right-t.right:i==="c"?a.left+a.width/2-(t.left+t.width/2):0,c=i==="t"?a.top-t.top:i==="b"?a.bottom-t.bottom:i==="m"?a.top+a.height/2-(t.top+t.height/2):0;n.x=Math.round((n.x+l/r)*2)/2,n.y=Math.round((n.y+c/r)*2)/2,_(o)}}),window.addEventListener("resize",O),window.addEventListener("scroll",O,!0),window.addEventListener("resize",A),window.addEventListener("scroll",A,!0)})();
>>>>>>> refs/remotes/origin/claude/project-thread-f90vj5
