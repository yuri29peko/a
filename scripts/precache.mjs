import { readdir } from 'node:fs/promises';
import path from 'node:path';
export async function collectPrecache(directory) {
  const selected = [];
  async function walk(folder) {
    for (const entry of await readdir(folder,{withFileTypes:true})) {
      const full=path.join(folder,entry.name);
      if(entry.isDirectory()) await walk(full);
      else {
        const file=path.relative(directory,full).split(path.sep).join('/');
        if(file.startsWith('_next/static/') || /^sprites\/(?!gunner-\d\.png)[^/]+\.(png|webp)$/.test(file) || (file==='assets/musou-eigo-logo-v1.webp' || file==='audio/musou-title-call.mp3') || ['apple-touch-icon.png','manifest.webmanifest'].includes(file))selected.push(file);
      }
    }
  }
  await walk(directory);
  return ['./',...selected.sort()];
}
