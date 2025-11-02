import fs from 'node:fs';
import path from 'node:path';

export interface KbDoc {
  id: string;
  content: string;
  source: string;
}

let cache: KbDoc[] | null = null;

function loadDocs(): KbDoc[] {
  if (cache) return cache;
  const dir = path.join(process.cwd(), 'data', 'system-manual');
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md'));
  const docs: KbDoc[] = files.map((f, idx) => ({
    id: String(idx),
    content: fs.readFileSync(path.join(dir, f), 'utf8'),
    source: f,
  }));
  // Split into chunks ~700 chars with overlap
  const chunks: KbDoc[] = [];
  const chunkSize = 700;
  const overlap = 120;
  for (const d of docs) {
    let i = 0;
    while (i < d.content.length) {
      const slice = d.content.slice(i, i + chunkSize);
      chunks.push({ id: `${d.source}-${i}`, content: slice, source: d.source });
      i += chunkSize - overlap;
    }
  }
  cache = chunks;
  return cache;
}

export async function simpleKbSearch(query: string, k = 5): Promise<KbDoc[]> {
  const docs = loadDocs();
  const q = normalize(query);
  const qTokens = new Set(tokenize(q));

  const scored = docs.map((d) => {
    const tks = tokenize(normalize(d.content));
    let score = 0;
    for (const t of tks) if (qTokens.has(t)) score += 1;
    // boost for direct substring
    if (d.content.toLowerCase().includes(q)) score += 5;
    return { doc: d, score };
  });
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, k).map((s) => s.doc);
}

function normalize(s: string) {
  return s.toLowerCase();
}

function tokenize(s: string) {
  return s.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
}
