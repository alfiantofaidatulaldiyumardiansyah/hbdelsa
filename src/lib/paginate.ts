/** Pecah teks panjang jadi halaman buku tanpa mengubah isi (hanya spasi di batas halaman). */
export function paginate(text: string, budget: number): string[] {
  const blocks = text.split(/\n{2,}/).flatMap((b) => (b.length <= budget ? [b] : split(b, budget)));
  const pages: string[] = [];
  let cur = "";
  for (const b of blocks) {
    if (cur && cur.length + b.length + 2 > budget) { pages.push(cur); cur = b; } else cur = cur ? `${cur}\n\n${b}` : b;
  }
  if (cur) pages.push(cur);
  return pages;
}
function split(b: string, budget: number): string[] {
  const toks = b.match(/[^.!?\n]+[.!?]*\s*/g) ?? [b];
  const out: string[] = []; let cur = "";
  for (const t of toks) { if (cur && cur.length + t.length > budget) { out.push(cur.trim()); cur = t; } else cur += t; }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
export function groupParas(paras: string[], budget: number, firstBudget = budget): string[][] {
  const out: string[][] = []; let cur: string[] = [], n = 0;
  for (const p of paras) { const b = out.length === 0 ? firstBudget : budget; if (cur.length && n + p.length > b) { out.push(cur); cur = []; n = 0; } cur.push(p); n += p.length; }
  if (cur.length) out.push(cur);
  return out;
}
