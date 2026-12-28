"use strict";

// Fallback for browsers without an installed English voice. Only the pinned
// Flite engine is fetched. Text and generated sound stay on the reader's device.
// Carnegie Mellon University, Flite. See flite-licence.txt.
const engineUrl = "https://cdn.jsdelivr.net/npm/@echogarden/flite-wasi@0.1.1/flite.wasm";
const integrity = "sha384-v9eZm5t7GiFuJh3+Qa4i4HqRTMjr3KXXoh1+Tw8PI//UckqBtN5QIE3pr4dDMhVA";
let engine;

// Minimal WASI adapter with a single in-memory output file, no filesystem access.
function render(module, text, speed) {
  const encoder = new TextEncoder();
  const args = ["flite", "-voice", "slt", "--setf", "duration_stretch=" + (1 / speed),
    "-t", text.replace(/[’]/g, "'").replace(/[“”]/g, '"'), "-o", "voice.wav"]
    .map(value => encoder.encode(value + "\0"));
  const out = new Uint8Array(2000000);
  let cursor = 0, length = 0;
  const memory = () => instance.exports.memory.buffer;
  const view = () => new DataView(memory());
  const put = (p, n) => view().setUint32(p, n, true);
  const wasm = {
    args_sizes_get(n, bytes) {
      put(n, args.length);
      put(bytes, args.reduce((sum, a) => sum + a.length, 0));
      return 0;
    },
    args_get(p, dst) {
      for (const a of args) {
        put(p, dst);
        new Uint8Array(memory()).set(a, dst);
        p += 4;
        dst += a.length;
      }
      return 0;
    },
    fd_prestat_get(fd, p) {
      if (fd !== 3) return 8;
      put(p, 0); put(p + 4, 1);
      return 0;
    },
    fd_prestat_dir_name(fd, p) { view().setUint8(p, 46); return 0; },
    fd_fdstat_get(fd, p) {
      new Uint8Array(memory(), p, 24).fill(0);
      view().setUint8(p, fd === 3 ? 3 : fd === 4 ? 4 : 2);
      return 0;
    },
    path_open(fd, flags, path, size, mode, rights, inherit, opts, p) {
      put(p, 4);
      return 0;
    },
    fd_write(fd, p, count, written) {
      let n = 0;
      for (let i = 0; i < count; i++, p += 8) {
        const start = view().getUint32(p, true);
        const bytes = view().getUint32(p + 4, true);
        if (fd === 4) {
          out.set(new Uint8Array(memory(), start, bytes), cursor);
          cursor += bytes;
          length = Math.max(length, cursor);
        }
        n += bytes;
      }
      put(written, n);
      return 0;
    },
    fd_seek(fd, offset, from, p) {
      cursor = (from === 0 ? 0 : from === 1 ? cursor : length) + Number(offset);
      view().setBigUint64(p, BigInt(cursor), true);
      return 0;
    },
    clock_time_get(clock, precision, p) {
      view().setBigUint64(p, BigInt(Date.now()) * 1000000n, true);
      return 0;
    },
    fd_read: () => 8, fd_close: () => 0, fd_fdstat_set_flags: () => 0,
    proc_exit(code) { if (code) throw Error("Speech error"); }
  };
  const instance = new WebAssembly.Instance(module, {wasi_snapshot_preview1: wasm});
  instance.exports._start();
  if (length <= 44) throw Error("Empty speech");
  return out.buffer.slice(0, length);
}

self.onmessage = async ({data}) => {
  try {
    if (!engine) {
      const response = await fetch(engineUrl, {integrity, credentials: "omit", referrerPolicy: "no-referrer"});
      if (!response.ok) throw Error("Voice download failed");
      engine = await WebAssembly.compile(await response.arrayBuffer());
    }
    const wav = render(engine, data.text, data.speed);
    self.postMessage({wav, id: data.id}, [wav]);
  } catch {
    self.postMessage({error: true, id: data.id});
  }
};
