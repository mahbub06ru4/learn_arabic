// Minimal uncompressed ZIP writer (audio is already compressed). files: [{name, data: Uint8Array}]
function zip(files) {
  const table = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
  const crc = d => { let c = 0xFFFFFFFF; for (const b of d) c = table[(c ^ b) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  const bytes = pairs => { const out = []; for (const [v, n] of pairs) for (let i = 0; i < n; i++) out.push((v >>> (8 * i)) & 255); return new Uint8Array(out); };
  const parts = [], central = []; let offset = 0;
  for (const f of files) {
    const name = new TextEncoder().encode(f.name), sum = crc(f.data), size = f.data.length;
    const common = [[20, 2], [0, 2], [0, 2], [0, 2], [33, 2], [sum, 4], [size, 4], [size, 4], [name.length, 2], [0, 2]];
    parts.push(bytes([[0x04034B50, 4], ...common]), name, f.data);
    central.push(bytes([[0x02014B50, 4], [20, 2], ...common, [0, 2], [0, 2], [0, 2], [0, 4], [offset, 4]]), name);
    offset += 30 + name.length + size;
  }
  const length = central.reduce((n, p) => n + p.length, 0);
  return [...parts, ...central, bytes([[0x06054B50, 4], [0, 2], [0, 2], [files.length, 2], [files.length, 2], [length, 4], [offset, 4], [0, 2]])];
}
