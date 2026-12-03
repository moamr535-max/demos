import { renderSite } from '/downloads/build/client-editor/renderer.mjs';
import fs from 'fs';
const slug = 'sample-gym';
const data = {
  name: 'جيم النموذج',
  type: 'gym',
  city: 'المحلة الكبرى',
  phone: '201000000000',
  phoneText: '010 0000 0000',
  address: 'شارع البحر، المحلة الكبرى',
  hours: 'يومياً من ١٠ ص لـ ١١ م',
  theme: 'refgym',
  slug,
  services: [
    { t: 'تمرين فردي مع كوتش', x: 'برنامج مخصص لهدفك، ومتابعة أسبوعية للوزن والقياسات.', price: '٧٥٠ جنيه / شهر' },
    { t: 'حصص جماعية', x: 'حصص ساعة كاملة: حديد وكارديو وتمارين وظيفية في مجموعات صغيرة.', price: '٤٥٠ جنيه / شهر' },
    { t: 'تغذية ومتابعة', x: 'خطة أكل بسيطة تناسب يومك، مع تعديل كل أسبوعين.', price: '٣٠٠ جنيه / شهر' }
  ],
  photo: 'photo.jpg',
  demo: false,
  sections: { services: true, why: true, steps: true, reviews: true, band: true, faq: true }
};
const record = { v: 1, saved: new Date().toISOString(), slug, name: data.name, theme: 'refgym', themeLabel: 'جيم داكن (IRON HOUSE)', data };
fs.writeFileSync('/downloads/build/sample/sample-gym/index.html', renderSite(data));
fs.writeFileSync('/downloads/build/sample/sample-gym/data.json', JSON.stringify(record, null, 2));
console.log('rendered', renderSite(data).length, 'bytes');
