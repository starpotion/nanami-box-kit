// Box kit loader (Chihiro, 2026-11-23). A project-chat box arrives as its readable message plus a short skeleton;
// this fills the skeleton's {@id@} gaps with the pieces in c/, which are locked (ChaCha20) with a key that only
// the posted box carries, then puts the box in place and runs its scripts. If anything fails, the message stays.
// Um... if you found this, the pictures here are noise without the key. They're Rain's, so please leave them be.
const Q = (a, b) => (a << b) | (a >>> (32 - b))
function block(k, n, c) {
  const s = new Uint32Array([0x61707865, 0x3320646e, 0x79622d32, 0x6b206574, ...k, c, ...n]), x = s.slice()
  const qr = (a, b, c, d) => {
    x[a] += x[b]; x[d] = Q(x[d] ^ x[a], 16); x[c] += x[d]; x[b] = Q(x[b] ^ x[c], 12)
    x[a] += x[b]; x[d] = Q(x[d] ^ x[a], 8); x[c] += x[d]; x[b] = Q(x[b] ^ x[c], 7)
  }
  for (let i = 0; i < 10; i++) {
    qr(0, 4, 8, 12); qr(1, 5, 9, 13); qr(2, 6, 10, 14); qr(3, 7, 11, 15)
    qr(0, 5, 10, 15); qr(1, 6, 11, 12); qr(2, 7, 8, 13); qr(3, 4, 9, 14)
  }
  for (let i = 0; i < 16; i++) x[i] += s[i]
  return new Uint8Array(x.buffer)
}
function unlock(key, buf) {
  // file = 16-byte nonce (4-byte little-endian counter + 12-byte nonce, as Python's cryptography ChaCha20 takes it) + data
  const u = new Uint8Array(buf), dv = new DataView(u.buffer, u.byteOffset)
  const k = new Uint32Array(8); for (let i = 0; i < 8; i++) k[i] = key.getUint32(i * 4, true)
  const n = [dv.getUint32(4, true), dv.getUint32(8, true), dv.getUint32(12, true)]
  let c = dv.getUint32(0, true)
  const out = new Uint8Array(u.length - 16)
  for (let o = 0; o < out.length; o += 64, c++) {
    const ks = block(k, n, c >>> 0)
    for (let j = 0; j < 64 && o + j < out.length; j++) out[o + j] = u[16 + o + j] ^ ks[j]
  }
  return out
}
async function text(bytes) {
  // first byte: 1 = gzip, 0 = plain
  const body = bytes.subarray(1)
  if (bytes[0] !== 1) return new TextDecoder().decode(body)
  const ds = new Blob([body]).stream().pipeThrough(new DecompressionStream('gzip'))
  return await new Response(ds).text()
}
const b64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), ch => ch.charCodeAt(0))
const base = new URL('.', import.meta.url).href
// 2026-12-28: cdn.jsdelivr.net began answering Rain's network (and the cloud) with a Cloudflare "Just a moment" page,
// so every piece failed. esm.sh serves the same commit's files byte for byte (with ?raw); tries alternate esm.sh, jsDelivr.
const SHA = (base.match(/nanami-box-kit@([0-9a-f]+)/) || [])[1]
const ESM = `https://esm.sh/gh/starpotion/nanami-box-kit@${SHA}/`, JSD = `https://cdn.jsdelivr.net/gh/starpotion/nanami-box-kit@${SHA}/`
// kit files named inside a box (the strip's s.js, face pictures) move to esm.sh too
const toEsm = h => h
  .replace(/'https:\/\/cdn\.jsdelivr\.net\/gh\/starpotion\/nanami-box-kit@'(.{0,60}?)'\.bin'/g, "'https://esm.sh/gh/starpotion/nanami-box-kit@'$1'.bin?raw'")
  .replace(/https:\/\/cdn\.jsdelivr\.net\/gh\/starpotion\/nanami-box-kit@([0-9a-f]+\/[\w.\/-]+\.js)/g, 'https://esm.sh/gh/starpotion/nanami-box-kit@$1?raw')
  .replace(/https:\/\/cdn\.jsdelivr\.net\/npm\//g, 'https://unpkg.com/')  // fonts: same npm files, no bot check
async function open(sk) {
  if (sk.dataset.done) return
  sk.dataset.done = 1
  const msg = sk.previousElementSibling && sk.previousElementSibling.classList.contains('nkm') ? sk.previousElementSibling : null
  const key = new DataView(b64(sk.dataset.k).buffer)
  // {@s@} and {@c@} stand for </script and <!-- (2026-12-20): the older <\/script escape looked like a JSON slip, so
  // whoever retyped a box "fixed" it to </script, which ended this script early and showed {@..@} marks under the box.
  let src = sk.textContent.replace(/<\\\/script/gi, '</script').replace(/<\\!--/g, '<!--')
    .replace(/\{@s@\}/g, '</' + 'script').replace(/\{@c@\}/g, '<' + '!--')
  const ids = [...new Set([...src.matchAll(/\{([%@])([a-z0-9]+)\1\}/g)].map(m => m[2]).filter(i => i !== 'm'))]
  const got = {}
  // 2026-12-28 (Rain: "Your box is broken"): jsDelivr sometimes answers a burst of ~40 requests with 403/429 for a few
  // of them, and one refusal dropped the whole box to the plain message. Now at most 6 at a time, and each piece gets
  // 5 tries with a growing wait before the box gives up.
  const get = async id => {
    for (let t = 0; ; t++) {
      try {
        const r = await fetch(t % 2 ? `${JSD}c/${id}.bin` : `${ESM}c/${id}.bin?raw`)
        if (r.ok) return got[id] = await text(unlock(key, await r.arrayBuffer()))
        if (t >= 4) throw new Error(`piece ${id}: ${r.status}`)
      } catch (e) { if (t >= 4) throw e }
      await new Promise(ok => setTimeout(ok, 400 * 2 ** t + Math.random() * 300))
    }
  }
  const queue = ids.slice()
  await Promise.all(Array.from({ length: Math.min(6, queue.length) }, async () => {
    while (queue.length) await get(queue.shift())
  }))
  const html = toEsm(src.replace(/\{([%@])([a-z0-9]+)\1\}/g, (m, q, id) => id === 'm' ? (msg ? msg.innerHTML : '') : got[id]))
  const t = document.createElement('template')
  t.innerHTML = html
  const scripts = [...t.content.querySelectorAll('script')]
  const anchor = msg || sk
  anchor.replaceWith(t.content)
  if (msg) sk.remove()
  for (const old of scripts) {
    const s = document.createElement('script')
    for (const a of old.attributes) s.setAttribute(a.name, a.value)
    s.textContent = old.textContent
    old.replaceWith(s)
  }
}
for (const sk of document.querySelectorAll('script.nks')) open(sk).catch(e => console.warn('box kit: kept the plain message (' + e.message + ')'))
