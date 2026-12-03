import { renderSite } from '/downloads/build/generator/engine.js';
import fs from 'fs';
const rec = JSON.parse(fs.readFileSync('/tmp/his_sample.json','utf8'));
rec.saved = new Date().toISOString();
fs.writeFileSync('/downloads/build/sample/sample-gym/index.html', renderSite(rec.data));
fs.writeFileSync('/downloads/build/sample/sample-gym/data.json', JSON.stringify(rec, null, 2));
const s = renderSite(rec.data);
console.log('name in html:', s.includes('جيم النموذج تعديل'), '| invented:', ['عميل هذا الشهر','١٢٤٠','الباقة الأساسية'].filter(n=>s.includes(n)));
