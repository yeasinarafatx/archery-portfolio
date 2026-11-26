import postcss from 'postcss';
import tailwindcss from '@tailwindcss/postcss';
import fs from 'node:fs';
import path from 'node:path';

const sourcePath = path.resolve('src/app/globals.source.css');
const targetPath = path.resolve('src/app/globals.css');

const source = fs.readFileSync(sourcePath, 'utf8');

const result = await postcss([tailwindcss()]).process(source, {
  from: sourcePath,
  to: targetPath,
});

fs.writeFileSync(targetPath, result.css, 'utf8');
console.log('✓ Compiled Tailwind CSS successfully (' + result.css.length + ' bytes)');
