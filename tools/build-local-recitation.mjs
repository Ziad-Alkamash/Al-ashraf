import fs from 'node:fs/promises';
import path from 'node:path';

// Build from the same verified text pages used by Firebase Hosting.
const source = path.resolve('firebase-public/quran-data/page-text');
const target = path.resolve('www/quran-text');
const chapters = Array.from({ length: 114 }, () => []);
for (let page = 1; page <= 604; page++) {
  const data = JSON.parse(await fs.readFile(path.join(source, `${String(page).padStart(3, '0')}.json`), 'utf8'));
  if (data.code !== 200 || !Array.isArray(data.data?.ayahs)) throw new Error(`Invalid page ${page}`);
  for (const ayah of data.data.ayahs) {
    const chapter = chapters[Number(ayah.surah?.number) - 1];
    if (!chapter || Number(ayah.numberInSurah) !== chapter.length + 1 || !ayah.text) throw new Error(`Invalid verse on page ${page}`);
    chapter.push({ n: ayah.numberInSurah, p: page, t: ayah.text });
  }
}
await fs.mkdir(target, { recursive: true });
for (let i = 0; i < chapters.length; i++) {
  if (!chapters[i].length) throw new Error(`Missing chapter ${i + 1}`);
  await fs.writeFile(path.join(target, `surah-${String(i + 1).padStart(3, '0')}.json`), JSON.stringify(chapters[i]));
}
console.log('Prepared local recitation text for 114 surahs.');
